import { KeyRound, Lock, ShieldCheck } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="page-banner relative mb-8 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-emerald-500/10 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <Lock className="h-3.5 w-3.5" />
            Data Protection
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Your privacy is important to us. We only store the account details
            needed to support login, order tracking, and store management.
          </p>
        </div>
      </div>

      <div className="store-card divide-y divide-slate-100 overflow-hidden text-sm text-slate-600">
        <div className="flex gap-4 p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <KeyRound className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Password Security
            </h2>
            <p className="mt-1.5 leading-relaxed">
              Passwords are stored using salted cryptographic hashing (
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-800">
                bcryptjs
              </code>
              ). We never share or expose private credentials or server secrets
              to the browser.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Session Verification
            </h2>
            <p className="mt-1.5 leading-relaxed">
              Session tokens are signed with HMAC-SHA256 and verified on the
              server using HTTP-only cookies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
