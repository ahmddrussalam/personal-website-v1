import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function AboutSection({ locale, dict }: Props) {
  const t = dict.home.about;
  return (
    <Section id="about" aria-labelledby="about-title">
      <SectionHeader id="about-title" index="03" label={t.label} title={t.title} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-6 text-lg leading-relaxed text-ink-soft sm:text-xl lg:col-span-7 lg:col-start-4">
          <p>{t.p1}</p>
          <p>{t.p2}</p>
          <div className="pt-2">
            <ArrowLink href={`/${locale}/about`}>{t.more}</ArrowLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
