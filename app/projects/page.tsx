import type { Metadata } from "next";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { projects } from "@/data/projects";

const PAGE_TITLE = "Projects — Christopher Alexander";
const PAGE_DESCRIPTION =
  "Production-inspired builds exploring AWS serverless patterns and distributed microservices architecture.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/projects",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Page header */}
      <section className="border-b border-zinc-800 pb-10">
        <p className="mb-3 text-3xl font-medium text-zinc-50">Projects</p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Production-inspired builds exploring AWS serverless patterns and distributed
          microservices architecture.
        </p>
      </section>

      {/* Project sections */}
      <div className="divide-y divide-zinc-800">
        {projects.map((project) => (
          <section key={project.slug} id={project.slug} className="scroll-mt-20 py-12">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-2xl font-medium text-zinc-50">{project.name}</p>
                <p className="mt-1 text-base text-zinc-500">{project.tagline}</p>
              </div>
              <div className="flex gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    className="flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-zinc-500"
                  >
                    <ExternalLink size={14} /> Live
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  className="flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-zinc-500"
                >
                  <GithubIcon size={14} /> GitHub
                </a>
              </div>
            </div>

            <p className="mb-5 max-w-2xl text-base leading-relaxed text-zinc-400">
              {project.description}
            </p>

            <ul className="mb-6 space-y-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-base leading-relaxed text-zinc-400"
                >
                  <span className="mt-1 text-amber-400">•</span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-amber-400/10 bg-amber-400/10 px-2 py-0.5 text-sm text-amber-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom note */}
      <div className="pt-8 pb-6">
        <p className="flex items-center gap-2 text-sm text-zinc-600">
          More projects in progress <ArrowUpRight size={14} />
        </p>
      </div>
    </>
  );
}
