"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="btn-secondary mb-6 py-2 px-3.5 text-xs"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to previous page
    </button>
  );
}
