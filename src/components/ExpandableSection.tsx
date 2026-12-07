"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface ExpandableSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function ExpandableSection({
  title,
  children,
}: ExpandableSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mt-8 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-5 ring-1 ring-slate-900/5">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between text-left font-bold text-slate-900"
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-blue-600 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
      {isExpanded && (
        <div className="mt-4 border-t border-slate-200/80 pt-4">{children}</div>
      )}
    </div>
  );
}
