import type { Metadata } from "next";
import { BlogList } from "@/components/BlogList";
import { getAllPosts } from "@/lib/blog";

const PAGE_TITLE = "Blog — Christopher Alexander";
const PAGE_DESCRIPTION =
  "Notes on AWS serverless architecture, microservices, and what I learned building the projects on this site.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/blog",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <p className="mb-3 text-3xl font-medium text-zinc-50">Blog</p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Notes on AWS serverless architecture, microservices, and what I learned
          building the projects on this site.
        </p>
      </section>

      <BlogList posts={posts} />
    </>
  );
}
