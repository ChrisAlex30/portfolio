"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { PostMeta } from "@/lib/blog-shared";
import {
  CATEGORIES,
  TAG_COLORS,
  DEFAULT_TAG_COLOR,
  formatPostDate,
} from "@/lib/blog-shared";

export function BlogList({ posts }: { posts: PostMeta[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Only topics that have at least one published post are offered.
  const categories = CATEGORIES.filter((category) =>
    posts.some((post) => post.category === category),
  );

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags);
  }, [posts]);

  const filteredPosts = posts.filter(
    (post) =>
      (!activeTag || post.tags.includes(activeTag)) &&
      (!activeCategory || post.category === activeCategory),
  );

  return (
    <>
      <div role="group" aria-label="Filter by topic" className="flex flex-wrap items-center gap-2 pt-6">
        <span className="w-14 text-sm text-zinc-400">Topic</span>
        {[null, ...categories].map((category) => (
          <button
            key={category ?? "all"}
            type="button"
            aria-pressed={activeCategory === category}
            onClick={() => setActiveCategory(category)}
            className={`rounded border px-2.5 py-1 text-sm transition-colors ${
              activeCategory === category
                ? "border-zinc-500 text-zinc-100"
                : "border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {category ?? "All"}
          </button>
        ))}
      </div>

      <div role="group" aria-label="Filter by tag" className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pt-3 pb-6">
        <span className="w-14 text-sm text-zinc-400">Tag</span>
        <button
          type="button"
          aria-pressed={activeTag === null}
          onClick={() => setActiveTag(null)}
          className={`rounded border px-2.5 py-1 text-sm transition-colors ${
            activeTag === null
              ? "border-zinc-600 text-zinc-100"
              : "border-zinc-800 text-zinc-400 hover:text-zinc-200"
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            aria-pressed={activeTag === tag}
            onClick={() => setActiveTag(tag === activeTag ? null : tag)}
            className={`rounded border px-2.5 py-1 text-sm transition-colors ${
              TAG_COLORS[tag] ?? DEFAULT_TAG_COLOR
            } ${activeTag === tag ? "ring-1 ring-current" : "opacity-80 hover:opacity-100"}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <p role="status" className="sr-only">
        {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"} shown
      </p>

      <div className="divide-y divide-zinc-800">
        {filteredPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block py-8"
          >
            <p className="mb-2 text-sm text-amber-300">{post.category}</p>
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
              <span className="text-sm text-zinc-400">
                {formatPostDate(post.date)}
              </span>
            </div>
            <h2 className="mb-2 flex items-center gap-2 text-lg font-medium leading-snug text-zinc-100">
              {post.title}
              <ArrowUpRight
                aria-hidden="true"
                size={16}
                className="text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100"
              />
            </h2>
            <p className="mb-3 max-w-xl text-base leading-relaxed text-zinc-400">
              {post.summary}
            </p>
            <p className="flex items-center gap-1.5 text-sm text-zinc-400">
              <Clock size={14} aria-hidden="true" /> {post.readingTime}
            </p>
          </Link>
        ))}

        {filteredPosts.length === 0 && (
          <p className="py-10 text-base text-zinc-400">
            No articles match these filters.
          </p>
        )}
      </div>
    </>
  );
}
