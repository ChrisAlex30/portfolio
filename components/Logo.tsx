import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="CA — Christopher Alexander, home"
      className={`flex items-center justify-center rounded-md border border-amber-400/20 bg-amber-400/10 font-medium text-amber-400 ${className}`}
    >
      CA
    </Link>
  );
}
