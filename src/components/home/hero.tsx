import Link from "next/link";
import type { CSSProperties } from "react";
import { Magnetic } from "@/components/motion/magnetic";
import { OceanShader } from "@/components/motion/ocean-shader";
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
    <section aria-labelledby="hero-title" className="relative overflow-clip">
      {/* Soft glow: the fallback while WebGL loads, or if it isn't available. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-48 size-[min(52rem,120vw)] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)]"
      />

      <OceanShader />
      {/* Fades the water into the page so the next section starts without a hard edge. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <Container className="hero-parallax relative grid min-h-[calc(100dvh-4.5rem)] grid-cols-1 content-end gap-14 pt-16 pb-14 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-16">
        <div className="flex flex-col gap-7 lg:col-span-8">
          <p className="rise font-mono text-xs tracking-[0.12em] text-muted uppercase sm:text-[13px]">{t.eyebrow}</p>

          <h1 id="hero-title" className="font-serif text-[clamp(4rem,14vw,9.25rem)] leading-[0.92] tracking-[-0.02em]">
            <span className="rise block" style={{ "--d": 1 } as CSSProperties}>
              {t.firstName}
            </span>
            <em className="rise block text-accent" style={{ "--d": 2 } as CSSProperties}>
              {t.lastName}
            </em>
          </h1>

          <p style={{ "--d": 3 } as CSSProperties} className="rise max-w-[38rem] text-lg leading-relaxed text-ink-soft sm:text-[22px] sm:leading-[1.45]">{t.tagline}</p>

          <div style={{ "--d": 4 } as CSSProperties} className="rise flex flex-wrap gap-3.5 pt-1">
            <Magnetic>
              <Link
                href={`/${locale}/work`}
                className="press inline-flex h-13 items-center rounded-full bg-ink px-7 text-base font-semibold text-bg transition-opacity hover:opacity-90"
              >
                {t.ctaWork}
              </Link>
            </Magnetic>
            <Magnetic>
              <Link
                href={`/${locale}#contact`}
                className="press inline-flex h-13 items-center rounded-full border border-line-strong bg-bg/40 px-7 text-base backdrop-blur-sm transition-colors hover:border-ink-soft"
              >
                {t.ctaContact}
              </Link>
            </Magnetic>
          </div>
        </div>

        <aside style={{ "--d": 5 } as CSSProperties} className="rise flex flex-col gap-5 sm:max-w-md lg:col-span-4 lg:max-w-none">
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
