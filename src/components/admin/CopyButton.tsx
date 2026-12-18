"use client";

import { useState } from "react";

export default function CopyButton({ text, label = "Copy link", className = "" }: { text: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          window.prompt("Copy this link:", text);
        }
      }}
      className={`inline-flex items-center justify-center rounded-full bg-brand-green px-4 py-2 text-[13px] font-medium text-brand-bg transition-opacity hover:opacity-90 ${className}`}
    >
      {copied ? "Copied" : label}
    </button>
  );
}
