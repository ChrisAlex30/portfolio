import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { TAG_COLORS, DEFAULT_TAG_COLOR, formatPostDate } from "@/lib/blog-shared";
import { mdxComponents } from "@/components/mdx-components";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { meta } = post;

  return pageMetadata({
    title: `${meta.title} — Christopher Alexander`,
    description: meta.summary,
    path: `/blog/${slug}`,
    publishedTime: meta.date,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const { meta, content } = post;

  return (
    <article className="pb-10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: meta.title,
          description: meta.summary,
          datePublished: meta.date,
          articleSection: meta.category,
          keywords: meta.tags,
          url: `${SITE_URL}/blog/${slug}`,
          mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
          author: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: SITE_NAME, url: SITE_URL },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: meta.title, path: `/blog/${slug}` },
        ])}
      />
      <header className="mb-8 border-b border-zinc-800 pb-8">
        <Link
          href="/blog"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-100"
        >
          <ArrowLeft size={14} aria-hidden="true" /> All articles
        </Link>
        <p className="mb-3 text-sm text-amber-300">{meta.category}</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {meta.tags.map((tag) => (
            <span
              key={tag}
              className={`rounded border px-2 py-0.5 text-sm ${
                TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="mb-3 text-3xl font-medium text-zinc-50">{meta.title}</h1>
        <div className="flex items-center gap-3 text-sm text-zinc-400">
          <span>{formatPostDate(meta.date)}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" /> {meta.readingTime}
          </span>
        </div>
      </header>

      <div className="max-w-2xl">
        <MDXRemote
          source={content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              rehypePlugins: [
                [
                  rehypePrettyCode,
                  { theme: "github-dark", keepBackground: false, bypassInlineCode: true },
                ],
              ],
            },
          }}
        />
      </div>
    </article>
  );
}
