import Link from "next/link";
import { ArrowRight, Clock, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import { FeaturedProjectCard } from "@/components/ProjectCards";
import { featuredProjects, supportingProjects } from "@/data/projects";
import { SKILLS } from "@/data/skills";
import { getAllPosts } from "@/lib/blog";
import { formatPostDate } from "@/lib/blog-shared";
import { pageMetadata } from "@/lib/seo";
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  RESUME_PATH,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "@/lib/site-config";

export const metadata = pageMetadata({
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  path: "/",
});

const CAPABILITIES = [
  {
    title: "Healthcare Platforms",
    body: "Applications for clinical and administrative workflows, and medical imaging integrations built around DICOM, Orthanc and OHIF.",
  },
  {
    title: "Backend & Distributed Systems",
    body: "APIs and services in Node.js and NestJS, data modelling, asynchronous processing and clear boundaries between services.",
  },
  {
    title: "Cloud Infrastructure",
    body: "Serverless backends on AWS, object storage for documents and imaging data, containerised services and deployment pipelines.",
  },
];

const PRINCIPLES = [
  { title: "Reliability over unnecessary complexity", body: "Pick the simplest design that holds up when something fails." },
  { title: "Clear service boundaries", body: "Each service owns its job and talks to others through defined interfaces." },
  { title: "Data integrity and consistency", body: "Verify what was written, and know which system is the source of truth." },
  { title: "Maintainable backend architecture", body: "Modular code and typed contracts, so changes stay local." },
  { title: "Observable asynchronous workflows", body: "Track background work so failures and retries are visible." },
  { title: "Practical cloud infrastructure", body: "Use managed services where they remove operational work." },
];


const SECTION = "border-b border-zinc-800 py-12";
const HEADING = "mb-6 text-sm uppercase tracking-wide text-zinc-400";
const MORE = "mt-6 inline-flex items-center gap-2 text-sm text-amber-300 hover:text-amber-200";
const SECONDARY_BUTTON =
  "flex items-center justify-center gap-2 rounded-md border border-zinc-700 px-6 py-3 text-base text-zinc-200 transition-colors hover:border-zinc-500";
const PRIMARY_BUTTON =
  "flex items-center justify-center gap-2 rounded-md bg-amber-400 px-6 py-3 text-base font-medium text-zinc-950 transition-colors hover:bg-amber-300";
const TEXT_LINK = "flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100";

export default function Home() {
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <section className="border-b border-zinc-800 pt-4 pb-14 sm:pt-10 sm:pb-20">
        <p className="mb-3 text-base text-zinc-400">Christopher Alexander</p>
        <h1 className="mb-4 text-4xl font-medium tracking-tight text-zinc-50 sm:text-5xl md:text-6xl">
          Senior Full-Stack Engineer
        </h1>
        <p className="mb-6 text-lg text-amber-300 md:text-xl">
          Healthcare Platforms · Backend Architecture · Cloud Systems
        </p>
        <p className="mb-8 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
          I build scalable web applications, healthcare platforms and backend systems.
          My work spans clinical workflows, medical imaging integrations, cloud
          infrastructure and distributed application architecture.
        </p>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <Link href="/projects" className={PRIMARY_BUTTON}>
            View Projects
          </Link>
          <a href={RESUME_PATH} className={SECONDARY_BUTTON}>
            <Download size={16} aria-hidden="true" /> Download Resume
          </a>
        </div>
        <div className="flex gap-6">
          <a href={GITHUB_URL} className={TEXT_LINK}>
            <GithubIcon size={16} /> GitHub
          </a>
          <a href={LINKEDIN_URL} className={TEXT_LINK}>
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>
      </section>

      <section aria-labelledby="capabilities" className={SECTION}>
        <h2 id="capabilities" className={HEADING}>What I build</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {CAPABILITIES.map((item) => (
            <div key={item.title} className="border-l-2 border-amber-400/40 pl-4">
              <h3 className="mb-2 text-lg font-medium text-zinc-50">{item.title}</h3>
              <p className="text-base leading-relaxed text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="featured" className={SECTION}>
        <h2 id="featured" className={HEADING}>Featured projects</h2>
        <div className="grid gap-5 md:grid-cols-2">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section aria-labelledby="expertise" className={SECTION}>
        <h2 id="expertise" className={HEADING}>Technical expertise</h2>
        <dl className="divide-y divide-zinc-900">
          {Object.entries(SKILLS).map(([category, items]) => (
            <div key={category} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
              <dt className="w-48 shrink-0 text-sm text-zinc-400 sm:pt-0.5">{category}</dt>
              <dd className="text-base leading-relaxed text-zinc-200">{items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="approach" className={SECTION}>
        <h2 id="approach" className={HEADING}>Engineering approach</h2>
        <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 md:grid-cols-3">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <h3 className="mb-1 text-base font-medium text-zinc-100">{item.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="supporting" className={SECTION}>
        <h2 id="supporting" className={HEADING}>Selected supporting projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {supportingProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects#${project.slug}`}
              className="rounded-xl border border-zinc-800 p-5 transition-colors hover:border-zinc-600"
            >
              <h3 className="mb-1 text-base font-medium text-zinc-100">{project.name}</h3>
              <p className="mb-3 text-sm leading-relaxed text-zinc-400">{project.summary}</p>
              <p className="text-sm text-zinc-400">{project.stack.slice(0, 3).join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="articles" className={SECTION}>
        <h2 id="articles" className={HEADING}>Latest technical articles</h2>
        <div className={`grid gap-4 ${latestPosts.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="flex flex-col rounded-xl border border-zinc-800 p-5 transition-colors hover:border-zinc-600"
            >
              <p className="mb-2 text-sm text-amber-300">{post.category}</p>
              <h3 className="mb-3 text-lg font-medium leading-snug text-zinc-100">{post.title}</h3>
              <p className="mt-auto flex flex-wrap items-center gap-1.5 text-sm text-zinc-400">
                {formatPostDate(post.date)}
                <span aria-hidden="true">·</span>
                <Clock size={14} aria-hidden="true" /> {post.readingTime}
              </p>
            </Link>
          ))}
        </div>
        <Link href="/blog" className={MORE}>
          All articles <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </section>

      <section aria-labelledby="cta" className="py-14 text-center">
        <h2 id="cta" className="mx-auto mb-6 max-w-2xl text-2xl font-medium leading-snug text-zinc-50">
          Have a healthcare platform or backend engineering challenge? Let&apos;s connect.
        </h2>
        <a href={`mailto:${EMAIL}`} className={`${PRIMARY_BUTTON} mx-auto max-w-full break-all sm:w-fit`}>
          <Mail size={16} aria-hidden="true" className="shrink-0" /> {EMAIL}
        </a>
        <div className="mt-5 flex justify-center gap-6">
          <a href={GITHUB_URL} className={TEXT_LINK}>
            <GithubIcon size={16} /> GitHub
          </a>
          <a href={LINKEDIN_URL} className={TEXT_LINK}>
            <LinkedinIcon size={16} /> LinkedIn
          </a>
        </div>
      </section>
    </>
  );
}
