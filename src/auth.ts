import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";
import type { AppSession, SessionUser, UserRole } from "@/types/auth";

export type { AppSession, SessionUser, UserRole };

export const SESSION_COOKIE_NAME = "shopsphere_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

interface SessionTokenPayload extends SessionUser {
  iat: number;
  exp: number;
}

function readAuthSecret(): string | null {
  const secret = process.env.AUTH_SECRET?.trim();
  return secret || null;
}

function requireAuthSecret(): string {
  const secret = readAuthSecret();
  if (!secret) {
    throw new Error("AUTH_SECRET environment variable is not configured.");
  }
  return secret;
}

function signPayload(encodedPayload: string, secret: string): Buffer {
  return crypto
    .createHmac("sha256", secret)
    .update(encodedPayload)
    .digest();
}

export function createSessionToken(user: SessionUser): string {
  const secret = requireAuthSecret();
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionTokenPayload = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    iat: now,
    exp: now + SESSION_MAX_AGE_SECONDS,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const signature = signPayload(encodedPayload, secret).toString("base64url");
  return `${encodedPayload}.${signature}`;
}

export function verifySessionToken(token: string): SessionUser | null {
  const secret = readAuthSecret();
  if (!secret || !token) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }

  const [encodedPayload, encodedSignature] = parts;
  if (!encodedPayload || !encodedSignature) {
    return null;
  }

  const providedSignature = Buffer.from(encodedSignature, "base64url");
  if (providedSignature.toString("base64url") !== encodedSignature) {
    return null;
  }

  const expectedSignature = signPayload(encodedPayload, secret);
  if (
    providedSignature.length !== expectedSignature.length ||
    !crypto.timingSafeEqual(providedSignature, expectedSignature)
  ) {
    return null;
  }

  try {
    const decoded = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as Partial<SessionTokenPayload>;

    const now = Math.floor(Date.now() / 1000);
    if (
      typeof decoded.id !== "string" ||
      typeof decoded.name !== "string" ||
      typeof decoded.email !== "string" ||
      (decoded.role !== "USER" && decoded.role !== "ADMIN") ||
      typeof decoded.exp !== "number" ||
      decoded.exp <= now
    ) {
      return null;
    }

    return {
      id: decoded.id,
      name: decoded.name,
      email: decoded.email,
      role: decoded.role,
    };
  } catch {
    return null;
  }
}

export function isSecureRequest(request?: NextRequest): boolean {
  if (!request) {
    return process.env.NODE_ENV === "production";
  }

  const forwardedProto = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  if (forwardedProto) {
    return forwardedProto === "https";
  }

  return request.nextUrl.protocol === "https:";
}

export function getSessionCookieOptions(
  maxAge = SESSION_MAX_AGE_SECONDS,
  secure = process.env.NODE_ENV === "production"
) {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge,
  };
}

export async function auth(): Promise<AppSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }

  const user = verifySessionToken(token);
  if (!user) {
    return null;
  }

  return { user };
}
