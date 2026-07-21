import type { Metadata } from "next";
import { Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";

const PAGE_TITLE = "Contact — Christopher Alexander";
const PAGE_DESCRIPTION =
  "Every way to reach Christopher Alexander — email, LinkedIn, GitHub, and a downloadable resume.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/contact",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const CONNECT_LINKS = [
  { label: "Email", value: "yeshua15530@gmail.com", href: "mailto:yeshua15530@gmail.com", icon: Mail },
  { label: "LinkedIn", value: "linkedin.com/in/christopher-alexander", href: "https://linkedin.com/in/christopher-alexander", icon: LinkedinIcon },
  { label: "GitHub", value: "github.com/ChrisAlex30", href: "https://github.com/ChrisAlex30", icon: GithubIcon },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <p className="mb-3 text-3xl font-medium text-zinc-50">Contact</p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Open to remote roles across UAE, the Gulf, and Europe. Here&apos;s every
          way to reach me.
        </p>
      </section>

      <section className="border-b border-zinc-800 py-10">
        <div className="space-y-3">
          {CONNECT_LINKS.map(({ label, value, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              className="flex items-center gap-4 rounded-xl border border-zinc-800 px-5 py-4 transition-colors hover:border-zinc-700"
            >
              <Icon size={18} className="text-amber-300" />
              <div>
                <p className="text-sm uppercase tracking-wide text-zinc-500">
                  {label}
                </p>
                <p className="text-base text-zinc-200">{value}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="py-10 text-center">
        <p className="mb-4 text-base text-zinc-400">Prefer a document?</p>
        <a
          href="/resume.pdf"
          className="inline-flex items-center gap-2 rounded-md border border-zinc-700 px-5 py-2.5 text-base text-zinc-200 transition-colors hover:border-zinc-500"
        >
          <Download size={16} /> Download resume
        </a>
      </section>
    </>
  );
}
