import Link from "next/link";
import type { Metadata } from "next";
import { Download, ExternalLink, Clock } from "lucide-react";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { TAG_COLORS, DEFAULT_TAG_COLOR } from "@/lib/blog-shared";

const PAGE_TITLE = "Christopher Alexander — Backend-Focused Full Stack Engineer";
const PAGE_DESCRIPTION =
  "Backend-focused full stack engineer building with Node.js, AWS serverless (Lambda, API Gateway, Cognito), and distributed microservices.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

const STACK = ["Node.js", "TypeScript", "AWS Lambda", "API Gateway", "Docker", "Next.js"];

const featuredProjects = projects.filter((project) => project.featured);
const latestPosts = getAllPosts().slice(0, 3);

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-zinc-800 pb-16 text-center">
        <p className="mb-3 text-3xl font-medium text-zinc-50 sm:text-4xl md:text-5xl">
          Christopher Alexander
        </p>
        <p className="mb-8 text-base text-zinc-400 sm:text-lg md:text-xl">
          Backend-Focused Full Stack Engineer — Node.js · AWS Serverless · Microservices
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4">
          <Link
            href="/projects"
            className="w-full rounded-md bg-amber-400 px-6 py-3 text-center text-base font-medium text-zinc-950 transition-colors hover:bg-amber-300 sm:w-auto"
          >
            View projects
          </Link>
          <a
            href="/resume.pdf"
            className="flex w-full items-center justify-center gap-2 rounded-md border border-zinc-700 px-6 py-3 text-base text-zinc-200 transition-colors hover:border-zinc-500 sm:w-auto"
          >
            <Download size={16} /> Download resume
          </a>
        </div>
      </section>

      {/* Featured projects */}
      <section className="border-b border-zinc-800 py-12">
        <p className="mb-6 text-sm uppercase tracking-wide text-zinc-500">
          Featured projects
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects#${project.slug}`}
              className="group rounded-xl border border-zinc-800 bg-zinc-900 p-6 transition-colors hover:border-zinc-700"
            >
              <div className="mb-2 flex items-start justify-between">
                <p className="text-lg font-medium text-zinc-50">{project.name}</p>
                <ExternalLink
                  size={16}
                  className="text-zinc-600 transition-colors group-hover:text-zinc-400"
                />
              </div>
              <p className="mb-4 text-base leading-relaxed text-zinc-400">
                {project.summary}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-amber-400/10 bg-amber-400/10 px-2 py-0.5 text-sm text-amber-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest from the blog */}
      <section className="border-b border-zinc-800 py-12">
        <p className="mb-6 text-sm uppercase tracking-wide text-zinc-500">
          Latest from the blog
        </p>
        <div
          className={`grid gap-4 ${
            latestPosts.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
          }`}
        >
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-xl border border-zinc-800 p-5 transition-colors hover:border-zinc-700"
            >
              <span
                className={`rounded border px-2 py-0.5 text-sm ${
                  TAG_COLORS[post.tags[0]] ?? DEFAULT_TAG_COLOR
                }`}
              >
                {post.tags[0]}
              </span>
              <p className="mt-3 mb-2 text-lg font-medium leading-snug text-zinc-100">
                {post.title}
              </p>
              <p className="flex items-center gap-1.5 text-sm text-zinc-500">
                <Clock size={14} /> {post.readingTime}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="py-12">
        <p className="mb-6 text-sm uppercase tracking-wide text-zinc-500">
          Tech stack
        </p>
        <div className="flex flex-wrap gap-2">
          {STACK.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800 px-3 py-1.5 text-sm text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
