import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Laptop,
  Mail,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { auth } from "@/auth";
import LogoutButton from "@/components/auth/LogoutButton";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) {
    redirect("/login?callbackUrl=/account");
  }

  const headerList = await headers();
  const userAgent = headerList.get("user-agent") || "Browser";
  const initial = (session.user.name || "U").charAt(0).toUpperCase();

  return (
    <div className="container mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="store-card overflow-hidden">
        <div className="relative bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-950 px-6 py-7 text-white sm:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-xl font-extrabold text-white ring-1 ring-white/25 backdrop-blur-xs">
              {initial}
            </div>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                <UserCheck className="h-3 w-3" />
                Verified Session
              </div>
              <h1 className="mt-1.5 truncate text-2xl font-extrabold tracking-tight">
                Account Profile
              </h1>
              <p className="text-xs text-slate-300">
                Dynamic server-verified cookie session
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <dl className="grid gap-3 text-sm">
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5">
              <dt className="text-slate-500">Name</dt>
              <dd className="font-bold text-slate-900">{session.user.name}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5">
              <dt className="inline-flex items-center gap-1.5 text-slate-500">
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                Email
              </dt>
              <dd className="truncate font-semibold text-slate-900">
                {session.user.email}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5">
              <dt className="inline-flex items-center gap-1.5 text-slate-500">
                <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                Role
              </dt>
              <dd>
                <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                  {session.user.role}
                </span>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5">
              <dt className="inline-flex items-center gap-1.5 text-slate-500">
                <Laptop className="h-3.5 w-3.5 text-slate-400" />
                Client
              </dt>
              <dd className="max-w-xs truncate text-xs text-slate-600">
                {userAgent}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <Link
              href="/dashboard"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Link>
            <LogoutButton />
          </div>
        </div>
      </div>
    </div>
  );
}
