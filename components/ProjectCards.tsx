import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "./icons";
import type { Project } from "@/data/projects";

export function StackTags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded border border-zinc-800 px-2 py-0.5 text-sm text-zinc-300"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project }: { project: Project }) {
  const link =
    "flex items-center gap-2 rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-zinc-500";

  return (
    <div className="flex flex-wrap gap-3">
      {project.liveUrl && (
        <a href={project.liveUrl} className={link} aria-label={`${project.name}: live site`}>
          <ExternalLink size={14} aria-hidden="true" /> Live
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} className={link} aria-label={`${project.name}: GitHub repository`}>
          <GithubIcon size={14} /> GitHub
        </a>
      )}
    </div>
  );
}

export function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-xl border border-zinc-800 bg-zinc-900 p-5 sm:p-7">
      {project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1280}
          height={720}
          sizes="(min-width: 768px) 460px, 100vw"
          className="mb-6 rounded-lg border border-zinc-800"
        />
      ) : (
        project.flow && (
          <ol
            aria-label="Data flow"
            className="mb-6 flex flex-wrap items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 p-4 font-mono text-sm text-zinc-300"
          >
            {project.flow.map((step, index) => (
              <li key={step} className="flex items-center gap-2">
                {index > 0 && (
                  <ArrowRight size={14} aria-hidden="true" className="text-amber-400" />
                )}
                {step}
              </li>
            ))}
          </ol>
        )
      )}
      <h3 className="mb-2 text-xl font-medium text-zinc-50">{project.name}</h3>
      <p className="mb-3 text-sm text-amber-300">{project.tagline}</p>
      <p className="mb-5 text-base leading-relaxed text-zinc-400">{project.description}</p>
      <div className="mb-6">
        <StackTags tags={project.stack.slice(0, 5)} />
      </div>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-auto flex items-center gap-2 self-start text-base font-medium text-amber-300 hover:text-amber-200"
      >
        Read case study <span className="sr-only">: {project.name}</span>
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </article>
  );
}
