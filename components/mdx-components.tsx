import type { ComponentPropsWithoutRef } from "react";
import type { MDXComponents } from "mdx/types";

// rehype-pretty-code wraps block code as <figure><pre><code data-language>,
// but leaves inline `code` untouched (bypassInlineCode: true) — that's how
// these two are told apart below.
export const mdxComponents: MDXComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mb-4 mt-10 text-2xl font-medium text-zinc-50" {...props} />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mb-3 mt-8 text-xl font-medium text-zinc-50" {...props} />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p className="mb-5 text-base leading-relaxed text-zinc-300" {...props} />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="mb-5 list-disc space-y-2 pl-5 text-base leading-relaxed text-zinc-300"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="mb-5 list-decimal space-y-2 pl-5 text-base leading-relaxed text-zinc-300"
      {...props}
    />
  ),
  a: (props: ComponentPropsWithoutRef<"a">) => (
    <a
      className="text-amber-300 underline underline-offset-2 hover:text-amber-200"
      {...props}
    />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="mb-5 border-l-2 border-zinc-700 pl-4 italic text-zinc-400"
      {...props}
    />
  ),
  figure: (props: ComponentPropsWithoutRef<"figure">) => (
    <figure className="my-6" {...props} />
  ),
  pre: (props: ComponentPropsWithoutRef<"pre">) => (
    <pre
      tabIndex={0}
      className="overflow-x-auto rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-sm leading-relaxed"
      {...props}
    />
  ),
  code: (props: ComponentPropsWithoutRef<"code">) => {
    const isBlockCode = Boolean(
      (props as Record<string, unknown>)["data-language"]
    );
    return (
      <code
        className={
          isBlockCode
            ? "font-mono text-sm"
            : "rounded bg-zinc-800 px-1.5 py-0.5 font-mono text-sm text-zinc-200"
        }
        {...props}
      />
    );
  },
};
