"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { useAuth } from "@/components/Providers";
import { LoginFormValues, loginSchema } from "@/lib/validations/auth.schema";
import type { SessionUser } from "@/types/auth";

interface LoginFormProps {
  callbackUrl: string;
  registered?: boolean;
}

export default function LoginForm({
  callbackUrl,
  registered = false,
}: LoginFormProps) {
  const router = useRouter();
  const { setUser, refreshSession } = useAuth();
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormValues) {
    setAuthError("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        user?: SessionUser;
      };

      if (!response.ok) {
        setAuthError(
          payload.error || "Invalid email or password. Please try again."
        );
        setLoading(false);
        return;
      }

      if (payload.user) {
        setUser(payload.user);
      } else {
        await refreshSession();
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setAuthError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="store-card p-6 shadow-xl shadow-slate-900/5 sm:p-8">
      {registered && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
        >
          Account created! Please sign in with your email and password.
        </div>
      )}

      {authError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700"
        >
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            {...register("email")}
            placeholder="you@example.com"
            className="input-field"
          />
          {errors.email && (
            <p
              id="login-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            {...register("password")}
            placeholder="Enter password"
            className="input-field"
          />
          {errors.password && (
            <p
              id="login-password-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          <LogIn className="h-4 w-4" />
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-bold text-blue-600 hover:underline"
        >
          Register
        </Link>
      </p>
    </div>
  );
}
