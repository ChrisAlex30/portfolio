"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-6 z-50 mb-12 flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-900/60 px-6 py-4 backdrop-blur">
      <Logo className="h-9 w-9 text-sm" />
      <div className="flex gap-8 text-base">
        {NAV_LINKS.map((link) => {
          const isActive =
            link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={
                isActive
                  ? "font-medium text-zinc-100"
                  : "text-zinc-400 transition-colors hover:text-zinc-200"
              }
            >
              {link.label}
            </Link>
          );
        })}
      </div>
      <div className="w-9" />
    </nav>
  );
}
