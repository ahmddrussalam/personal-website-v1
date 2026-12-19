import type { Metadata } from "next";
import { PostList } from "@/components/devlog/post-list";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { posts } from "@/content/devlog";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  const locale = await getLocale();
  return { title: dict.pages.devlog.title, description: dict.pages.devlog.intro, alternates: localeAlternates(locale, `/devlog`) };
}

export default async function DevlogPage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <PageTransition>
    <>
      <PageIntro title={dict.pages.devlog.title} intro={dict.pages.devlog.intro} />
      <Container className="pb-24 lg:pb-36">
        {posts.length ? (
          <PostList posts={posts} locale={locale} />
        ) : (
          <p className="border-t border-line pt-8 text-ink-soft">{dict.devlog.empty}</p>
        )}
      </Container>
    </>
    </PageTransition>
  );
}
