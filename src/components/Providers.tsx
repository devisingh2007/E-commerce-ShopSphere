"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { SessionUser } from "@/types/auth";
import type { CartItem } from "@/types/cart";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

interface AuthContextValue {
  user: SessionUser | null;
  status: AuthStatus;
  setUser: (user: SessionUser | null) => void;
  refreshSession: () => Promise<SessionUser | null>;
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  hydrated: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity: number) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
}

const CART_STORAGE_KEY = "shopsphere_cart";
const EMPTY_CART: CartItem[] = [];

let cachedRawCart: string | null | undefined;
let cachedCartSnapshot: CartItem[] = EMPTY_CART;
const cartListeners = new Set<() => void>();

function sanitizeStoredCart(raw: unknown): CartItem[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is CartItem => {
    return (
      Boolean(item) &&
      typeof item === "object" &&
      typeof item.productId === "string" &&
      typeof item.name === "string" &&
      typeof item.price === "number" &&
      typeof item.image === "string" &&
      typeof item.variantId === "string" &&
      typeof item.variantName === "string" &&
      typeof item.quantity === "number" &&
      item.quantity > 0 &&
      typeof item.maxStock === "number"
    );
  });
}

function getCartSnapshot(): CartItem[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRawCart) {
      return cachedCartSnapshot;
    }
    cachedRawCart = raw;
    cachedCartSnapshot = raw ? sanitizeStoredCart(JSON.parse(raw)) : EMPTY_CART;
    return cachedCartSnapshot;
  } catch {
    cachedRawCart = null;
    cachedCartSnapshot = EMPTY_CART;
    return EMPTY_CART;
  }
}

function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === CART_STORAGE_KEY) {
      cachedRawCart = undefined;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeCartSnapshot(nextItems: CartItem[]) {
  const serialized = JSON.stringify(nextItems);
  cachedRawCart = serialized;
  cachedCartSnapshot = nextItems;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota issues
  }
  for (const listener of cartListeners) {
    listener();
  }
}

const noopSubscribe = () => () => {};

const AuthContext = createContext<AuthContextValue | null>(null);
const CartContext = createContext<CartContextValue | null>(null);

export default function Providers({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<SessionUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  );
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );

  const setUser = useCallback((nextUser: SessionUser | null) => {
    setUserState(nextUser);
    setStatus(nextUser ? "authenticated" : "unauthenticated");
  }, []);

  const refreshSession = useCallback(async (): Promise<SessionUser | null> => {
    try {
      const response = await fetch("/api/auth/session", {
        cache: "no-store",
      });
      if (!response.ok) {
        setUser(null);
        return null;
      }
      const data = (await response.json()) as { user?: SessionUser | null };
      const nextUser = data.user ?? null;
      setUser(nextUser);
      return nextUser;
    } catch {
      setUser(null);
      return null;
    }
  }, [setUser]);

  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        const response = await fetch("/api/auth/session", {
          cache: "no-store",
        });
        const data = response.ok
          ? ((await response.json()) as { user?: SessionUser | null })
          : { user: null };
        if (!active) return;
        setUser(data.user ?? null);
      } catch {
        if (!active) return;
        setUser(null);
      }
    }

    loadSession();

    const handleFocus = () => {
      void refreshSession();
    };
    window.addEventListener("focus", handleFocus);

    return () => {
      active = false;
      window.removeEventListener("focus", handleFocus);
    };
  }, [refreshSession, setUser]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity: number) => {
      if (item.maxStock <= 0 || quantity <= 0) return;

      const prev = getCartSnapshot();
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.productId === item.productId &&
          entry.variantId === item.variantId
      );

      if (existingIndex === -1) {
        writeCartSnapshot([
          ...prev,
          {
            ...item,
            quantity: Math.min(quantity, item.maxStock),
          },
        ]);
        return;
      }

      writeCartSnapshot(
        prev.map((entry, idx) =>
          idx === existingIndex
            ? {
                ...entry,
                maxStock: item.maxStock,
                price: item.price,
                name: item.name,
                image: item.image,
                quantity: Math.min(entry.quantity + quantity, item.maxStock),
              }
            : entry
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      const prev = getCartSnapshot();
      if (quantity <= 0) {
        writeCartSnapshot(
          prev.filter(
            (entry) =>
              !(entry.productId === productId && entry.variantId === variantId)
          )
        );
        return;
      }

      writeCartSnapshot(
        prev.map((entry) =>
          entry.productId === productId && entry.variantId === variantId
            ? {
                ...entry,
                quantity: Math.max(1, Math.min(quantity, entry.maxStock)),
              }
            : entry
        )
      );
    },
    []
  );

  const removeItem = useCallback((productId: string, variantId: string) => {
    const prev = getCartSnapshot();
    writeCartSnapshot(
      prev.filter(
        (entry) =>
          !(entry.productId === productId && entry.variantId === variantId)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    writeCartSnapshot(EMPTY_CART);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const authValue = useMemo(
    () => ({ user, status, setUser, refreshSession }),
    [user, status, setUser, refreshSession]
  );

  const cartValue = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [items, totalItems, subtotal, hydrated, addItem, updateQuantity, removeItem, clearCart]
  );

  return (
    <AuthContext.Provider value={authValue}>
      <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within Providers.");
  }
  return ctx;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within Providers.");
  }
  return ctx;
}
