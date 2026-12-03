"use client";

import { useState } from "react";

interface ExpandableSectionProps {
  title: string;
  children: React.ReactNode;
}

export default function ExpandableSection({ title, children }: ExpandableSectionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="border border-slate-200 rounded-lg p-4 mt-6 bg-white">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex justify-between items-center text-left font-bold text-slate-800"
      >
        <span>{title}</span>
        <span className="text-blue-600 text-lg">{isExpanded ? "▲" : "▼"}</span>
      </button>
      {isExpanded && <div className="mt-4 pt-4 border-t border-slate-100">{children}</div>}
    </div>
  );
}