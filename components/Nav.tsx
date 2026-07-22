"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav className="sticky top-6 z-50 mb-12 rounded-lg border border-zinc-800 bg-zinc-900/60 backdrop-blur">
      <div className="flex items-center justify-between px-6 py-4">
        <Logo className="h-9 w-9 text-sm" />
        <div className="hidden gap-8 text-base md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                isLinkActive(link.href)
                  ? "font-medium text-zinc-100"
                  : "text-zinc-400 transition-colors hover:text-zinc-200"
              }
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="hidden w-9 md:block" />
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative h-6 w-6 text-zinc-300 transition-colors hover:text-zinc-100 md:hidden"
        >
          <Menu
            size={24}
            className={`absolute inset-0 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          />
          <X
            size={24}
            className={`absolute inset-0 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Always rendered so the closing transition can play — height/opacity
          driven by isOpen instead of unmounting the element outright. */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-zinc-800 px-2 py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block rounded-md px-4 py-3 text-base transition-colors ${
                  isLinkActive(link.href)
                    ? "font-medium text-zinc-100"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}