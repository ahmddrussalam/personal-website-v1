import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/**
 * How Markdown elements look inside devlog posts.
 * `## Heading` becomes the h2 below, `- item` the li, and so on.
 */
const components: MDXComponents = {
  h2: (props) => <h2 className="mt-14 mb-4 font-serif text-[clamp(1.9rem,4vw,2.6rem)] leading-tight text-ink" {...props} />,
  h3: (props) => <h3 className="mt-10 mb-3 font-serif text-2xl text-ink" {...props} />,
  p: (props) => <p className="my-5 text-lg leading-[1.75] text-ink-soft" {...props} />,
  ul: (props) => <ul className="my-5 flex list-disc flex-col gap-2 pl-6 text-lg leading-relaxed text-ink-soft marker:text-accent" {...props} />,
  ol: (props) => <ol className="my-5 flex list-decimal flex-col gap-2 pl-6 text-lg leading-relaxed text-ink-soft marker:text-muted" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  blockquote: (props) => <blockquote className="my-8 border-l-2 border-accent pl-6 [&>p]:my-0 [&>p]:font-serif [&>p]:text-[1.75rem] [&>p]:leading-snug [&>p]:text-ink" {...props} />,
  hr: () => <hr className="my-12 border-line" />,
  code: (props) => <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.88em] text-ink" {...props} />,
  pre: (props) => (
    <pre className="my-6 overflow-x-auto rounded-md border border-line bg-surface p-5 font-mono text-sm leading-relaxed [&>code]:bg-transparent [&>code]:p-0" {...props} />
  ),
  a: ({ href = "", ...props }) => {
    const className = "text-ink underline decoration-line-strong underline-offset-4 hover:decoration-accent";
    return href.startsWith("/") ? (
      <Link href={href} className={className} {...props} />
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props} />
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
