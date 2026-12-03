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
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <nav
      aria-label="Main"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
      className="sticky top-4 z-50 mb-12 rounded-lg border border-zinc-800 bg-zinc-900/90 backdrop-blur sm:top-6"
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Logo className="h-9 w-9 text-sm" />
        <div className="hidden gap-8 text-base md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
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
          aria-controls="mobile-menu"
          className="relative h-9 w-9 text-zinc-300 transition-colors hover:text-zinc-100 md:hidden"
        >
          <Menu
            size={24}
            aria-hidden="true"
            className={`absolute inset-1.5 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            }`}
          />
          <X
            size={24}
            aria-hidden="true"
            className={`absolute inset-1.5 transition-all duration-300 ease-in-out ${
              isOpen ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Always rendered so the closing transition can play. `invisible` keeps
          the closed links out of the tab order and accessibility tree. */}
      <div
        id="mobile-menu"
        className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
          isOpen ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0">
          <div className="border-t border-zinc-800 px-2 py-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                aria-current={pathname === link.href ? "page" : undefined}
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
