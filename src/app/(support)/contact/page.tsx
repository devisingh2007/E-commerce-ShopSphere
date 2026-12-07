import { Headphones, Mail, MapPin } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="page-banner relative overflow-hidden p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-500/10 blur-2xl"
        />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <Headphones className="h-3.5 w-3.5" />
            Support
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Contact Us
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Have a question about an order or product? Send us a message below
            and our team will get back to you quickly.
          </p>

          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 font-medium text-slate-700 shadow-2xs">
              <Mail className="h-4 w-4 text-blue-600" />
              support@shopsphere.com
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 font-medium text-slate-700 shadow-2xs">
              <MapPin className="h-4 w-4 text-blue-600" />
              Bengaluru, India
            </span>
          </div>
        </div>
      </div>

      <ContactForm />
    </div>
  );
}
