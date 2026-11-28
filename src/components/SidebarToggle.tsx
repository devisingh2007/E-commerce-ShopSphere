"use client";

import { useState } from "react";

export default function SidebarToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className="md:hidden mb-4 px-3 py-1.5 bg-slate-200 rounded text-sm"
    >
      {isOpen ? "Hide Filters" : "Show Filters"}
    </button>
  );
}