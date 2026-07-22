import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Logo } from "./Logo";
import { CopyEmail } from "./CopyEmail";

const SITE_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const CONNECT_LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/christopher-alexander", icon: LinkedinIcon },
  { label: "GitHub", href: "https://github.com/ChrisAlex30", icon: GithubIcon },
];

export function Footer() {
  return (
    <footer className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900 px-8 py-8">
      <div className="flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-10">
        <div>
          <Logo className="mb-3 h-8 w-8 text-sm" />
          <p className="text-sm leading-relaxed text-zinc-500 sm:max-w-[240px]">
            Open to remote roles across UAE, the Gulf, and Europe.
          </p>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-wide text-zinc-600">
            Site
          </p>
          {SITE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mb-2 block text-sm text-zinc-400 hover:text-zinc-200"
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-wide text-zinc-600">
            Connect
          </p>
          <CopyEmail />
          {CONNECT_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="mb-2 flex items-center gap-2 text-sm text-amber-300 hover:text-amber-200"
            >
              <Icon size={14} /> {label}
            </a>
          ))}
        </div>
      </div>
      <div className="mt-6 border-t border-zinc-800 pt-4">
        <p className="text-sm text-zinc-600">
          © {new Date().getFullYear()} Christopher Alexander
        </p>
      </div>
    </footer>
  );
}