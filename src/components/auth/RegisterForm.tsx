"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserPlus } from "lucide-react";
import {
  RegisterFormValues,
  registerSchema,
} from "@/lib/validations/auth.schema";

export default function RegisterForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterFormValues) {
    setServerError("");
    setLoading(true);

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = await response.json();
      if (!response.ok) {
        setServerError(payload.error || "Could not create account.");
        setLoading(false);
        return;
      }

      router.push("/login?registered=true");
    } catch {
      setServerError("Network error while creating account.");
      setLoading(false);
    }
  }

  return (
    <div className="store-card p-6 shadow-xl shadow-slate-900/5 sm:p-8">
      {serverError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-700"
        >
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="reg-name"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "reg-name-error" : undefined}
            {...register("name")}
            placeholder="Your full name"
            className="input-field"
          />
          {errors.name && (
            <p
              id="reg-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "reg-email-error" : undefined}
            {...register("email")}
            placeholder="you@example.com"
            className="input-field"
          />
          {errors.email && (
            <p
              id="reg-email-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="mb-1.5 block text-sm font-semibold text-slate-700"
          >
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "reg-password-error" : undefined
            }
            {...register("password")}
            placeholder="At least 6 characters"
            className="input-field"
          />
          {errors.password && (
            <p
              id="reg-password-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600"
            >
              {errors.password.message}
            </p>
          )}
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full">
          <UserPlus className="h-4 w-4" />
          {loading ? "Creating Account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-blue-600 hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
