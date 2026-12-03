import { BlogList } from "@/components/BlogList";
import { getAllPosts } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

const DESCRIPTION =
  "Notes on backend architecture, AWS, distributed systems and what I learned building the projects on this site.";

export const metadata = pageMetadata({
  title: "Blog — Christopher Alexander",
  description: DESCRIPTION,
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="border-b border-zinc-800 pb-10">
        <h1 className="mb-3 text-3xl font-medium text-zinc-50">Blog</h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">{DESCRIPTION}</p>
      </section>

      <BlogList posts={posts} />
    </>
  );
}
