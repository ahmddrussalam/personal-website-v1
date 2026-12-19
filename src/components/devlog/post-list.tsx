import Link from "next/link";
import type { Post } from "@/content/devlog";
import type { Locale } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { pick } from "@/i18n/localized";

type Props = { posts: Post[]; locale: Locale; headingLevel?: "h2" | "h3" };

/** Rows of posts: date on the left, title and summary on the right. */
export function PostList({ posts, locale, headingLevel = "h2" }: Props) {
  const Heading = headingLevel;
  return (
    <ul className="flex flex-col border-t border-line">
      {posts.map((post) => (
        <li key={post.slug} className="reveal border-b border-line">
          <Link
            href={`/${locale}/devlog/${post.slug}`}
            className="press group grid grid-cols-1 gap-3 py-8 lg:grid-cols-12 lg:gap-6"
          >
            <time dateTime={post.date} className="font-mono text-xs tracking-[0.08em] text-muted uppercase lg:col-span-3 lg:pt-2">
              {formatDate(post.date, locale)}
            </time>
            <div className="flex flex-col gap-3 lg:col-span-8">
              <Heading className="font-serif text-3xl leading-tight transition-colors group-hover:text-accent sm:text-4xl">
                {pick(post.title, locale)}
              </Heading>
              <p className="max-w-2xl leading-relaxed text-ink-soft">{pick(post.summary, locale)}</p>
              <p className="font-mono text-xs text-muted">{post.tags.join(" · ")}</p>
            </div>
            <span aria-hidden="true" className="hidden text-2xl text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent lg:col-span-1 lg:block lg:justify-self-end lg:pt-1">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
