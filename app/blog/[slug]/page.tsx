import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { Clock } from "lucide-react";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";
import { TAG_COLORS, DEFAULT_TAG_COLOR, formatPostDate } from "@/lib/blog-shared";
import { mdxComponents } from "@/components/mdx-components";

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

  return {
    title: `${meta.title} — Christopher Alexander`,
    description: meta.summary,
    openGraph: {
      title: meta.title,
      description: meta.summary,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: meta.date,
      images: ["/opengraph-image"],
    },
    twitter: {
      title: meta.title,
      description: meta.summary,
      images: ["/opengraph-image"],
    },
  };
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
    <article className="py-10">
      <header className="mb-8 border-b border-zinc-800 pb-8">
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
        <div className="flex items-center gap-3 text-sm text-zinc-500">
          <span>{formatPostDate(meta.date)}</span>
          <span aria-hidden="true">·</span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} /> {meta.readingTime}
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
