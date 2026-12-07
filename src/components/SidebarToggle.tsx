"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";

interface SidebarToggleProps {
  children: React.ReactNode;
}

export default function SidebarToggle({ children }: SidebarToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full shrink-0 md:w-64">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="mb-4 flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-xs ring-1 ring-slate-900/5 md:hidden"
      >
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-blue-600" />
          Filter Catalog
        </span>
        <span className="text-xs font-bold text-blue-600">
          {isOpen ? "Hide ▲" : "Show ▼"}
        </span>
      </button>
      <div className={`${isOpen ? "block" : "hidden"} md:block`}>
        {children}
      </div>
    </div>
  );
}
