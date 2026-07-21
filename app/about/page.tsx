import type { Metadata } from "next";
import { Download } from "lucide-react";

const PAGE_TITLE = "About — Christopher Alexander";
const PAGE_DESCRIPTION =
  "Backend-focused full stack engineer with 7+ years building web applications, now focused on AWS serverless architecture.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/about",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const SKILLS = {
  Languages: ["TypeScript", "JavaScript", "SQL"],
  Backend: ["Node.js", "Express.js", "Serverless Framework", "REST APIs"],
  "Cloud & AWS": ["Lambda", "API Gateway", "Cognito", "S3", "EventBridge", "SQS", "Amplify"],
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Databases: ["MongoDB", "PostgreSQL", "MySQL"],
  Infrastructure: ["Docker", "Docker Compose", "Redis", "RabbitMQ"],
};

const TIMELINE = [
  { period: "2018 — 2024", title: "Full Stack Engineer", org: "IQ Classes and Info Solutions" },
  { period: "2024 — 2025", title: "Full Stack Engineer (Next.js / AWS)", org: "PowerWeave Software" },
  { period: "2025 — Present", title: "Independent AWS Serverless & Microservices Projects", org: "Self-directed" },
];

export default function AboutPage() {
  return (
    <>
      {/* Bio */}
      <section className="border-b border-zinc-800 pb-10">
        <p className="mb-3 text-3xl font-medium text-zinc-50">About</p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          I&apos;m a backend-focused full stack engineer with 7+ years building web
          applications, and the last couple of years pulled deliberately toward AWS
          serverless architecture. I like systems that scale without babysitting —
          Lambda functions that just run, queues that absorb load instead of
          forwarding it, services that fail independently instead of together. Most
          of what&apos;s on this site came out of rebuilding that instinct from scratch
          with AWS-native tools instead of a traditional server.
        </p>
      </section>

      {/* Currently learning */}
      <section className="border-b border-zinc-800 py-6">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <p className="text-base text-zinc-400">
            Currently working toward{" "}
            <span className="text-zinc-200">
              AWS Certified Developer Associate (DVA-C02)
            </span>
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-zinc-800 py-10">
        <p className="mb-5 text-sm uppercase tracking-wide text-zinc-500">
          Path so far
        </p>
        <div className="space-y-5">
          {TIMELINE.map((t) => (
            <div key={t.title} className="flex gap-4">
              <p className="w-32 shrink-0 pt-0.5 text-sm text-zinc-600">
                {t.period}
              </p>
              <div>
                <p className="text-base font-medium text-zinc-100">{t.title}</p>
                <p className="text-sm text-zinc-500">{t.org}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="border-b border-zinc-800 py-10">
        <p className="mb-5 text-sm uppercase tracking-wide text-zinc-500">
          Skills
        </p>
        <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {Object.entries(SKILLS).map(([category, items]) => (
            <div key={category}>
              <p className="mb-2 text-sm text-zinc-500">{category}</p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 px-2.5 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 text-center">
        <p className="mb-4 text-base text-zinc-400">
          Want the full picture on paper?
        </p>
        <a
          href="/resume.pdf"
          className="inline-flex items-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-base font-medium text-zinc-950 transition-colors hover:bg-amber-300"
        >
          <Download size={16} /> Download resume
        </a>
      </section>
    </>
  );
}
