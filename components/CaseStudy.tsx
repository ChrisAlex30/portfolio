import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "./JsonLd";
import { StackTags } from "./ProjectCards";
import type { Project } from "@/data/projects";
import { breadcrumbJsonLd } from "@/lib/seo";

export type CaseStudySection = {
  id: string;
  title: string;
  body: React.ReactNode;
};

type Status = "Implemented" | "In validation" | "Planned";

const STATUS_STYLES: Record<Status, string> = {
  Implemented: "border-emerald-400/30 text-emerald-300",
  "In validation": "border-amber-400/30 text-amber-300",
  Planned: "border-zinc-600 text-zinc-300",
};

export function StatusList({ status, items }: { status: Status; items: string[] }) {
  return (
    <div className="mb-6">
      <p className={`mb-3 inline-block rounded border px-2 py-0.5 text-sm ${STATUS_STYLES[status]}`}>
        {status}
      </p>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function CaseStudy({
  project,
  sections,
}: {
  project: Project;
  sections: CaseStudySection[];
}) {
  return (
    <article>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.name, path: `/projects/${project.slug}` },
        ])}
      />
      <header className="border-b border-zinc-800 pb-10">
        <Link
          href="/projects"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
        >
          <ArrowLeft size={14} aria-hidden="true" /> All projects
        </Link>
        <h1 className="mb-3 text-3xl font-medium text-zinc-50 sm:text-4xl">{project.name}</h1>
        <p className="mb-5 text-base text-amber-300">{project.tagline}</p>
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-zinc-300">
          {project.description}
        </p>
        <StackTags tags={project.stack} />
      </header>

      <nav aria-label="On this page" className="border-b border-zinc-800 py-6">
        <ol className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2 md:grid-cols-3">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#${section.id}`} className="inline-block py-1 text-zinc-400 hover:text-zinc-100">
                {index + 1}. {section.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="max-w-3xl [&_li]:leading-relaxed [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-amber-400">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-28 pt-10 text-base text-zinc-300 [&>p]:mb-4"
          >
            <h2 id={`${section.id}-title`} className="mb-4 text-2xl font-medium text-zinc-50">
              {section.title}
            </h2>
            {section.body}
          </section>
        ))}
      </div>
      <div className="py-10" />
    </article>
  );
}
