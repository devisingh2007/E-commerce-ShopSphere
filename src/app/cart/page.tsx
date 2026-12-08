"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useAuth, useCart } from "@/components/Providers";

export default function CartPage() {
  const router = useRouter();
  const { user, status } = useAuth();
  const {
    items,
    totalItems,
    subtotal,
    hydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  const [shippingAddress, setShippingAddress] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleCheckout(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage("");

    const trimmedAddress = shippingAddress.trim();
    if (trimmedAddress.length < 10) {
      setErrorMessage(
        "Please enter a complete shipping address (at least 10 characters)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            variantName: item.variantName,
          })),
          shippingAddress: trimmedAddress,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        order?: { id: string };
      };

      if (!response.ok || !payload.order) {
        setErrorMessage(
          payload.error || "Unable to place your order. Please try again."
        );
        setSubmitting(false);
        return;
      }

      clearCart();
      router.push(`/dashboard/orders/${payload.order.id}`);
      router.refresh();
    } catch {
      setErrorMessage("Network error while placing your order.");
      setSubmitting(false);
    }
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="page-banner mb-8 flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ShoppingCart className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Shopping Cart
            </h1>
            <p className="text-sm text-slate-600">
              Review your selected items and complete checkout.
            </p>
          </div>
        </div>
        {hydrated && items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="btn-secondary py-2 text-xs text-red-700 hover:border-red-300 hover:bg-red-50 hover:text-red-800"
          >
            Clear Cart
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="store-card p-10 text-center text-sm text-slate-500">
          Loading cart...
        </div>
      ) : items.length === 0 ? (
        <div className="store-card mx-auto max-w-lg p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-xl font-extrabold text-slate-900">
            Your cart is empty
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Explore our catalog to add products before checking out.
          </p>
          <Link href="/products" className="btn-primary mt-6 inline-flex text-sm">
            Browse Products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((item) => (
              <div
                key={`${item.productId}:${item.variantId}`}
                className="store-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={item.image || "/images/logo.png"}
                    alt={item.name}
                    width={80}
                    height={80}
                    unoptimized
                    className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 bg-slate-50 object-cover"
                  />
                  <div className="min-w-0">
                    <Link
                      href={`/products/${item.productId}`}
                      className="line-clamp-2 font-bold text-slate-900 hover:text-blue-600 hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      Variant:{" "}
                      <span className="font-semibold text-slate-700">
                        {item.variantName}
                      </span>
                    </p>
                    <p className="mt-1 text-sm font-bold text-blue-700">
                      ${item.price.toLocaleString()} each
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center overflow-hidden rounded-xl border border-slate-300 bg-white">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      disabled={item.quantity <= 1 || submitting}
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity - 1
                        )
                      }
                      className="bg-slate-50 px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[2.5rem] px-3 text-center text-sm font-bold text-slate-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      disabled={item.quantity >= item.maxStock || submitting}
                      onClick={() =>
                        updateQuantity(
                          item.productId,
                          item.variantId,
                          item.quantity + 1
                        )
                      }
                      className="bg-slate-50 px-2.5 py-1.5 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-sm font-extrabold text-slate-900">
                      ${(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 hover:underline disabled:opacity-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="store-card h-fit p-6">
            <h2 className="border-b border-slate-100 pb-3 text-lg font-extrabold text-slate-900">
              Order Summary
            </h2>

            <dl className="mt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <dt>Total Items</dt>
                <dd className="font-semibold text-slate-900">{totalItems}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-base">
                <dt className="font-bold text-slate-900">Order Total</dt>
                <dd className="text-xl font-black text-slate-900">
                  ${subtotal.toLocaleString()}
                </dd>
              </div>
            </dl>

            {status === "loading" ? (
              <p className="mt-5 text-xs text-slate-500">
                Checking account session...
              </p>
            ) : !user ? (
              <div className="mt-6 space-y-3 rounded-xl border border-blue-200 bg-blue-50/70 p-4">
                <p className="text-xs leading-relaxed text-slate-700">
                  Sign in to your account to place this order and track delivery
                  from your dashboard.
                </p>
                <Link
                  href="/login?callbackUrl=/cart"
                  className="btn-primary w-full text-sm"
                >
                  <Lock className="h-4 w-4" />
                  Sign In to Checkout
                </Link>
              </div>
            ) : (
              <form onSubmit={handleCheckout} className="mt-6 space-y-4">
                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="shipping-address"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                  >
                    Shipping Address *
                  </label>
                  <textarea
                    id="shipping-address"
                    rows={3}
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="House/Flat no., Street, City, State, PIN Code"
                    className="input-field"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {submitting ? "Placing Order..." : "Place Order"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
