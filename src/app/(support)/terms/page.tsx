import { FileText, PackageCheck, ShieldAlert, UserCheck } from "lucide-react";

export default function TermsPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="page-banner relative mb-8 overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-500/10 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <FileText className="h-3.5 w-3.5" />
            Legal
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
            Welcome to ShopSphere. By browsing and using our store, you agree
            to follow these basic terms of service.
          </p>
        </div>
      </div>

      <div className="store-card divide-y divide-slate-100 overflow-hidden text-sm text-slate-600">
        <div className="flex gap-4 p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <PackageCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              1. Product Availability
            </h2>
            <p className="mt-1.5 leading-relaxed">
              Product prices and stock quantities are updated regularly and may
              change without prior notice.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <UserCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              2. User Accounts
            </h2>
            <p className="mt-1.5 leading-relaxed">
              Users are responsible for keeping their login credentials secure
              and providing accurate contact information.
            </p>
          </div>
        </div>

        <div className="flex gap-4 p-6">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              3. Privacy &amp; Security
            </h2>
            <p className="mt-1.5 leading-relaxed">
              We respect your privacy and protect account passwords with secure
              hashing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
