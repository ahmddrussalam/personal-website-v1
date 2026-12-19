import type { Metadata } from "next";
import { Gallery } from "@/components/beyond/gallery";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { littleThings } from "@/content/about";
import { photos, placeholderRatios } from "@/content/gallery";
import { inspirations } from "@/content/inspirations";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  const locale = await getLocale();
  return { title: dict.pages.beyondCode.title, description: dict.pages.beyondCode.intro, alternates: localeAlternates(locale, `/beyond-code`) };
}

function Heading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="flex flex-col gap-3">
      <h2 id={id} className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{title}</h2>
      {intro ? <p className="max-w-xl text-lg text-ink-soft">{intro}</p> : null}
    </div>
  );
}

export default async function BeyondCodePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.beyond;

  return (
    <PageTransition>
    <>
      <PageIntro title={dict.pages.beyondCode.title} intro={dict.pages.beyondCode.intro} />

      <section aria-labelledby="gallery-title" className="pb-24 lg:pb-32">
        <Container className="flex flex-col gap-10">
          <Heading id="gallery-title" title={t.gallery} intro={t.galleryIntro} />
          <Gallery photos={photos} placeholders={placeholderRatios} locale={locale} t={t} />
        </Container>
      </section>

      <section aria-labelledby="inspirations-title" className="border-t border-line py-24 lg:py-32">
        <Container className="flex flex-col gap-10">
          <Heading id="inspirations-title" title={t.inspirations} intro={t.inspirationsIntro} />
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {inspirations.map((person) => (
              <li key={person.name} className="reveal flex flex-col gap-4 rounded-md border border-line bg-surface p-6 sm:p-7">
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-3xl">{person.name}</h3>
                  <p className="font-mono text-xs tracking-[0.08em] text-muted uppercase">{pick(person.who, locale)}</p>
                </div>
                <p className="leading-relaxed text-ink-soft">{pick(person.lesson, locale)}</p>
                {person.link ? (
                  <a href={person.link} target="_blank" rel="noopener noreferrer" className="mt-auto w-fit text-sm text-ink underline underline-offset-4 hover:text-accent">
                    {t.source}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="little-title" className="border-t border-line py-24 lg:py-32">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <Heading id="little-title" title={t.littleThings} />
          </div>
          <ul className="flex flex-col lg:col-span-7 lg:col-start-6">
            {pick(littleThings, locale).map((item) => (
              <li key={item.slice(0, 20)} className="border-b border-line py-5 text-xl leading-relaxed text-ink-soft first:border-t">
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
    </PageTransition>
  );
}
