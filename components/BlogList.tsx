"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostMeta } from "@/lib/blog-shared";
import { TAG_COLORS, DEFAULT_TAG_COLOR, formatPostDate } from "@/lib/blog-shared";

export function BlogList({ posts }: { posts: PostMeta[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, [posts]);

  const filteredPosts = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 py-6">
        <button
          type="button"
          onClick={() => setActiveTag(null)}
          className={`rounded border px-2.5 py-1 text-sm transition-colors ${
            activeTag === null
              ? "border-zinc-600 text-zinc-100"
              : "border-zinc-800 text-zinc-500 hover:text-zinc-300"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`rounded border px-2.5 py-1 text-sm transition-colors ${
              TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
            } ${activeTag === tag ? "" : "opacity-50 hover:opacity-100"}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="divide-y divide-zinc-800">
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block py-8"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className={`rounded border px-2 py-0.5 text-sm ${
                    TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
                  }`}
                >
                  {tag}
                </span>
              ))}
              <span className="text-sm text-zinc-600">
                {formatPostDate(post.date)}
              </span>
            </div>
            <p className="mb-2 flex items-center gap-2 text-lg font-medium leading-snug text-zinc-100">
              {post.title}
              <ArrowUpRight
                size={16}
                className="text-zinc-600 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </p>
            <p className="mb-3 max-w-xl text-base leading-relaxed text-zinc-500">
              {post.summary}
            </p>
            <p className="flex items-center gap-1.5 text-sm text-zinc-600">
              <Clock size={14} /> {post.readingTime}
            </p>
          </Link>
        ))}

        {filteredPosts.length === 0 && (
          <p className="py-10 text-base text-zinc-500">
            No posts tagged &ldquo;{activeTag}&rdquo; yet.
          </p>
        )}
      </div>
    </>
  );
}
