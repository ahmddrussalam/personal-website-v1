import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { loadPost, posts } from "@/content/devlog";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { formatDate } from "@/i18n/format";
import { pick } from "@/i18n/localized";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

/** Only posts listed in src/content/devlog/index.ts exist. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/devlog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const locale = await getLocale();
  return {
    title: pick(post.title, locale),
    description: pick(post.summary, locale),
    alternates: localeAlternates(locale, `/devlog/${slug}`),
    openGraph: { type: "article", publishedTime: post.date, title: pick(post.title, locale), description: pick(post.summary, locale) },
  };
}

export default async function PostPage({ params }: PageProps<"/[lang]/devlog/[slug]">) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const locale = await getLocale();
  const dict = await getDictionary();
  const Body = await loadPost(slug, locale);

  return (
    <PageTransition>
    <article>
      <Container className="flex flex-col gap-8 pt-12 pb-10 sm:pt-16 lg:pt-20">
        <Link href={`/${locale}/devlog`} className="inline-flex min-h-11 w-fit items-center gap-2 font-mono text-xs tracking-[0.1em] text-muted uppercase hover:text-ink">
          <span aria-hidden="true">←</span> {dict.devlog.back}
        </Link>
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
          <p className="flex flex-wrap gap-x-3 font-mono text-xs tracking-[0.08em] text-muted uppercase">
            <span>{dict.devlog.published}</span>
            <time dateTime={post.date} className="text-ink-soft">{formatDate(post.date, locale)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.tags.join(" · ")}</span>
          </p>
          <h1 className="font-serif text-[clamp(2.75rem,7vw,5rem)] leading-[1] tracking-[-0.015em] text-balance">{pick(post.title, locale)}</h1>
          <p className="text-xl leading-relaxed text-ink-soft">{pick(post.summary, locale)}</p>
        </div>
      </Container>
      <Container className="pb-24 lg:pb-36">
        <div className="mx-auto max-w-3xl border-t border-line pt-6">
          <Body />
        </div>
      </Container>
    </article>
    </PageTransition>
  );
}
