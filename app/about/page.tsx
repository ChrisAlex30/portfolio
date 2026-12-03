import { Download } from "lucide-react";
import { SKILLS } from "@/data/skills";
import { pageMetadata } from "@/lib/seo";
import { RESUME_PATH } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About — Christopher Alexander",
  description:
    "Senior Full-Stack Engineer with 8+ years of software development experience across web applications, backend services, healthcare platforms and cloud systems.",
  path: "/about",
});

const BIO = [
  "I'm a Senior Full-Stack Engineer with 8+ years of software development experience, focused on building reliable web applications, backend services and cloud-connected platforms.",
  "My engineering experience spans the full application lifecycle — from frontend development and API design to database architecture, cloud integrations, deployment and production troubleshooting.",
  "Recently, I've been applying this experience to healthcare technology, building a Hospital Information System (HIS) and a DICOM/PACS imaging workflow platform. These projects involve clinical application workflows, medical imaging infrastructure, cloud synchronization, data integrity and operational reliability.",
  "My core stack includes TypeScript, Node.js, NestJS, React, Next.js and PostgreSQL, alongside practical experience with AWS, Docker, distributed systems and asynchronous processing.",
  "I enjoy solving engineering problems where architecture, reliability and maintainability matter as much as delivering features.",
];

const TIMELINE = [
  { period: "2018 — 2024", title: "Full Stack Engineer", org: "IQ Classes and Info Solutions" },
  { period: "2024 — 2025", title: "Full Stack Engineer (Next.js / AWS)", org: "PowerWeave Software" },
  { period: "2025 — Present", title: "Independent Software Engineering", org: "Self-directed" },
];

const LABEL = "mb-5 text-sm uppercase tracking-wide text-zinc-400";

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <h1 className="mb-4 text-3xl font-medium text-zinc-50">About</h1>
        <div className="max-w-2xl space-y-4">
          {BIO.map((paragraph) => (
            <p key={paragraph} className="text-base leading-relaxed text-zinc-300">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="border-b border-zinc-800 py-6">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
          <p className="text-base text-zinc-400">
            Currently working toward{" "}
            <span className="text-zinc-200">
              AWS Certified Developer Associate (DVA-C02)
            </span>
          </p>
        </div>
      </section>

      <section className="border-b border-zinc-800 py-10">
        <h2 className={LABEL}>Path so far</h2>
        <ol className="space-y-5">
          {TIMELINE.map((t) => (
            <li key={t.period} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
              <p className="w-36 shrink-0 pt-0.5 text-sm text-zinc-400">{t.period}</p>
              <div>
                <p className="text-base font-medium text-zinc-100">{t.title}</p>
                <p className="text-sm text-zinc-400">{t.org}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-b border-zinc-800 py-10">
        <h2 className={LABEL}>Skills</h2>
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {Object.entries(SKILLS).map(([category, items]) => (
            <div key={category}>
              <dt className="mb-2 text-sm text-zinc-400">{category}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 px-2.5 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-10 text-center">
        <p className="mb-4 text-base text-zinc-400">Want the full picture on paper?</p>
        <a
          href={RESUME_PATH}
          className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-base font-medium text-zinc-950 transition-colors hover:bg-amber-300"
        >
          <Download size={16} aria-hidden="true" /> Download resume
        </a>
      </section>
    </>
  );
}
