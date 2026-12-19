import Link from "next/link";
import { Container } from "@/components/ui/container";
import { challengeTotal, latestApp, shippedCount } from "@/content/challenge";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function Hero({ locale, dict }: Props) {
  const t = dict.hero;
  const progress = t.challengeProgress
    .replace("{done}", String(shippedCount))
    .replace("{total}", String(challengeTotal));

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Soft glow. The animated ocean shader replaces this in milestone 5. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-48 size-[min(52rem,120vw)] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />

      <Container className="relative grid min-h-[calc(100dvh-4.5rem)] grid-cols-1 content-end gap-14 pt-16 pb-14 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-16">
        <div className="flex flex-col gap-7 lg:col-span-8">
          <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase sm:text-[13px]">{t.eyebrow}</p>

          <h1 id="hero-title" className="font-serif text-[clamp(4rem,14vw,9.25rem)] leading-[0.92] tracking-[-0.02em]">
            {t.firstName}
            <br />
            <em className="text-accent">{t.lastName}</em>
          </h1>

          <p className="max-w-[38rem] text-lg leading-relaxed text-ink-soft sm:text-[22px] sm:leading-[1.45]">{t.tagline}</p>

          <div className="flex flex-wrap gap-3.5 pt-1">
            <Link
              href={`/${locale}/work`}
              className="inline-flex h-13 items-center rounded-full bg-ink px-7 text-base font-semibold text-bg transition-opacity hover:opacity-90"
            >
              {t.ctaWork}
            </Link>
            <Link
              href={`/${locale}#contact`}
              className="inline-flex h-13 items-center rounded-full border border-line-strong px-7 text-base transition-colors hover:border-ink-soft"
            >
              {t.ctaContact}
            </Link>
          </div>
        </div>

        <aside className="flex flex-col gap-5 sm:max-w-md lg:col-span-4 lg:max-w-none">
          <div
            role="img"
            aria-label={t.photo}
            className="hidden aspect-[4/5] w-full place-items-center rounded-md border border-line bg-surface font-mono text-[13px] text-muted lg:grid"
          >
            {t.photo}
          </div>

          <div className="flex items-baseline justify-between border-t border-line pt-4">
            <span className="font-mono text-xs tracking-[0.1em] text-muted uppercase">{t.challenge}</span>
            <span className="font-serif text-[34px] leading-none" aria-label={progress}>
              {shippedCount}
              <span className="text-muted">/{challengeTotal}</span>
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
            {Array.from({ length: challengeTotal }, (_, i) => (
              <div key={i} className={`h-1 rounded-full ${i < shippedCount ? "bg-accent" : "bg-line"}`} />
            ))}
          </div>
          {latestApp ? (
            <p className="text-sm text-muted">
              {t.latest}{" "}
              <Link href={`/${locale}/work/${latestApp.slug}`} className="border-b border-line-strong text-ink hover:border-ink">
                {latestApp.name}
              </Link>{" "}
              — {t.latestDescription}
            </p>
          ) : null}
        </aside>
      </Container>
    </section>
  );
}
