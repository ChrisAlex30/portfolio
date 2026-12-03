export const CATEGORIES = [
  "Healthcare Engineering",
  "DICOM & Medical Imaging",
  "Backend Architecture",
  "AWS & Cloud Systems",
  "Distributed Systems",
  "TypeScript Engineering",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type PostFrontmatter = {
  title: string;
  date: string;
  tags: string[];
  summary: string;
  category: Category;
  /** Drafts are left out of listings, routes and the sitemap. */
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTime: string;
};

export const TAG_COLORS: Record<string, string> = {
  serverless: "text-emerald-300 bg-emerald-400/10 border-emerald-400/10",
  "aws-s3": "text-amber-300 bg-amber-400/10 border-amber-400/10",
  eventbridge: "text-amber-300 bg-amber-400/10 border-amber-400/10",
  microservices: "text-sky-300 bg-sky-400/10 border-sky-400/10",
  docker: "text-sky-300 bg-sky-400/10 border-sky-400/10",
};

export const DEFAULT_TAG_COLOR = "text-zinc-300 bg-zinc-800/50 border-zinc-700";

export function formatPostDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
