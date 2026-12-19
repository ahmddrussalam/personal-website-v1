import type { Metadata } from "next";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { aboutStory, journey, principles } from "@/content/about";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  const locale = await getLocale();
  return { title: dict.pages.about.title, description: dict.pages.about.intro, alternates: localeAlternates(locale, `/about`) };
}

export default async function AboutPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.aboutPage;

  return (
    <PageTransition>
    <>
      <PageIntro title={dict.pages.about.title} intro={dict.pages.about.intro} />

      <Container className="grid grid-cols-1 gap-12 pb-24 lg:grid-cols-12 lg:gap-6 lg:pb-32">
        <div
          role="img"
          aria-label={dict.hero.photo}
          className="grid aspect-[4/5] w-full max-w-sm place-items-center rounded-md border border-line bg-surface font-mono text-[13px] text-muted lg:col-span-4 lg:max-w-none"
        >
          {dict.hero.photo}
        </div>
        <div className="flex flex-col gap-6 text-lg leading-[1.75] text-ink-soft sm:text-xl lg:col-span-7 lg:col-start-6">
          {pick(aboutStory, locale).map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
      </Container>

      <section aria-labelledby="journey-title" className="border-t border-line py-24 lg:py-32">
        <Container className="flex flex-col gap-10">
          <h2 id="journey-title" className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{t.journey}</h2>
          <ol className="reveal grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((step, i) => (
              <li key={step.label.en} className="flex flex-col gap-3 bg-bg p-6">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-mono text-xs tracking-[0.08em] text-muted uppercase">{pick(step.label, locale)}</span>
                <span className="font-serif text-2xl leading-snug">{pick(step.text, locale)}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="border-t border-line py-24 lg:py-32">
        <Container className="flex flex-col gap-10">
          <h2 id="principles-title" className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{t.principles}</h2>
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {principles.map((item) => (
              <li key={item.title.en} className="reveal flex flex-col gap-3 border-t border-line pt-6">
                <h3 className="font-serif text-3xl">{pick(item.title, locale)}</h3>
                <p className="leading-relaxed text-ink-soft">{pick(item.body, locale)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="about-cta" className="border-t border-line py-24 lg:py-32">
        <Container className="flex flex-col gap-6">
          <h2 id="about-cta" className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-none">{t.cta}</h2>
          <div className="flex flex-wrap gap-x-8">
            <ArrowLink href={`/${locale}#contact`}>{t.ctaLink}</ArrowLink>
            <ArrowLink href={`/${locale}/beyond-code`}>{t.beyond}</ArrowLink>
          </div>
        </Container>
      </section>
    </>
    </PageTransition>
  );
}
