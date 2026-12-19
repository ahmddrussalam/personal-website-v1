import { PostList } from "@/components/devlog/post-list";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { posts } from "@/content/devlog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { locale: Locale; dict: Dictionary };

/** The three newest posts. Hidden while there are none. */
export function DevlogSection({ locale, dict }: Props) {
  if (!posts.length) return null;
  const t = dict.devlog;
  return (
    <Section id="devlog" aria-labelledby="devlog-title">
      <SectionHeader id="devlog-title" index="06" label={t.label} title={t.title} intro={t.intro} />
      <PostList posts={posts.slice(0, 3)} locale={locale} headingLevel="h3" />
      <div>
        <ArrowLink href={`/${locale}/devlog`}>{t.all}</ArrowLink>
      </div>
    </Section>
  );
}
