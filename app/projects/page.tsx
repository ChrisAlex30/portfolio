import { FeaturedProjectCard, ProjectLinks, StackTags } from "@/components/ProjectCards";
import { featuredProjects, supportingProjects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Healthcare platform and medical imaging case studies, plus AWS serverless and microservices projects.";

export const metadata = pageMetadata({
  title: "Projects — Christopher Alexander",
  description: DESCRIPTION,
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <h1 className="mb-3 text-3xl font-medium text-zinc-50">Projects</h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">{DESCRIPTION}</p>
      </section>

      <section aria-labelledby="featured" className="border-b border-zinc-800 py-10">
        <h2 id="featured" className="mb-6 text-sm uppercase tracking-wide text-zinc-400">
          Featured
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <div key={project.slug} id={project.slug} className="flex scroll-mt-28 flex-col [&>article]:flex-1">
              <FeaturedProjectCard project={project} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="supporting" className="py-10">
        <h2 id="supporting" className="text-sm uppercase tracking-wide text-zinc-400">
          Supporting projects
        </h2>
        <div className="divide-y divide-zinc-800">
          {supportingProjects.map((project) => (
            <article key={project.slug} id={project.slug} className="scroll-mt-28 py-8">
              <div className="mb-3 flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-medium text-zinc-50">{project.name}</h3>
                  <p className="mt-1 text-sm text-zinc-400">{project.tagline}</p>
                </div>
                <ProjectLinks project={project} />
              </div>
              <p className="mb-4 max-w-2xl text-base leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <ul className="mb-5 max-w-2xl list-disc space-y-1.5 pl-5 text-base leading-relaxed text-zinc-400 marker:text-amber-400">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <StackTags tags={project.stack} />
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
