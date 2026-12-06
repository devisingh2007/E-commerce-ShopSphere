import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { auth } from "@/auth";
import LoginForm from "@/components/auth/LoginForm";

export const dynamic = "force-dynamic";

function getSafeCallbackUrl(raw?: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/dashboard";
  }
  return raw;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; registered?: string }>;
}) {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }

  const params = await searchParams;
  const callbackUrl = getSafeCallbackUrl(params.callbackUrl);

  return (
    <div className="hero-surface px-4 py-14">
      <div className="mx-auto max-w-md">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900">
            Welcome Back
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Sign in to view your dashboard and manage your orders.
          </p>
        </div>

        <LoginForm
          callbackUrl={callbackUrl}
          registered={params.registered === "true"}
        />

        <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white/90 p-4 text-xs text-slate-600 shadow-xs ring-1 ring-slate-900/5">
          <p className="font-bold text-slate-900">Seeded Test Accounts</p>
          <p className="mt-1">
            Customer: <span className="font-mono font-semibold">user@shopsphere.com</span> /{" "}
            <span className="font-mono font-semibold">User@123</span>
          </p>
          <p className="mt-0.5">
            Admin: <span className="font-mono font-semibold">admin@shopsphere.com</span> /{" "}
            <span className="font-mono font-semibold">Admin@123</span>
          </p>
        </div>
      </div>
    </div>
  );
}
