import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { pageMetadata } from "@/lib/seo";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_PATH } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Contact — Christopher Alexander",
  description:
    "Contact Christopher Alexander by email, LinkedIn or GitHub, and download a resume.",
  path: "/contact",
});

const strip = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

const CONNECT_LINKS = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
  { label: "LinkedIn", value: strip(LINKEDIN_URL), href: LINKEDIN_URL, icon: LinkedinIcon },
  { label: "GitHub", value: strip(GITHUB_URL), href: GITHUB_URL, icon: GithubIcon },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <h1 className="mb-3 text-3xl font-medium text-zinc-50">Contact</h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Open to remote international engineering opportunities. Have a healthcare
          platform or backend engineering challenge? Let&apos;s connect.
        </p>
      </section>

      <section className="border-b border-zinc-800 py-10">
        <ul className="space-y-3">
          {CONNECT_LINKS.map(({ label, value, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                className="flex items-center gap-4 rounded-xl border border-zinc-800 px-4 py-4 transition-colors hover:border-zinc-700 sm:px-5"
              >
                <span aria-hidden="true" className="shrink-0 text-amber-300">
                  <Icon size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm uppercase tracking-wide text-zinc-400">
                    {label}
                  </span>
                  <span className="block text-base break-words text-zinc-200">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-10 text-center">
        <p className="mb-4 text-base text-zinc-400">Prefer a document?</p>
        <a
          href={RESUME_PATH}
          className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-5 py-2.5 text-base text-zinc-200 transition-colors hover:border-zinc-500"
        >
          <Download size={16} aria-hidden="true" /> Download resume
        </a>
      </section>
    </>
  );
}
