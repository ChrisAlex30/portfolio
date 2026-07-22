"use client";

import { useState } from "react";
import { Mail, Copy, Check } from "lucide-react";

const EMAIL = "christopher@chrisalex.online";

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
    <button
      type="button"
      onClick={handleCopy}
      className="mb-2 flex w-full items-center gap-2 text-sm text-amber-300 hover:text-amber-200"
      aria-label="Copy email address"
    >
      <Mail size={14} />
      <span>{EMAIL}</span>
      {copied ? (
        <Check size={13} className="text-emerald-400" />
      ) : (
        <Copy size={13} className="text-zinc-500" />
      )}
    </button>
  );
}