"use client";

import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";
import { EMAIL } from "@/lib/site-config";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API can fail (permissions, insecure context) — fail silently,
      // the address is still visible as text either way
    }
  };

  return (
    <div className="mb-2 flex items-center gap-1 text-sm">
      <a
        href={`mailto:${EMAIL}`}
        className="flex items-center gap-2 text-amber-300 hover:text-amber-200"
      >
        <Mail size={14} aria-hidden="true" />
        {EMAIL}
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="rounded p-1 text-zinc-400 hover:text-zinc-200"
      >
        {copied ? (
          <Check size={13} aria-hidden="true" className="text-emerald-400" />
        ) : (
          <Copy size={13} aria-hidden="true" />
        )}
      </button>
      <span role="status" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </div>
  );
}
