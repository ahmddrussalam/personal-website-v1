import Link from "next/link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { challengeApps, challengeTotal } from "@/content/challenge";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function ChallengeSection({ locale, dict }: Props) {
  const t = dict.home.challenge;
  const slots = Array.from({ length: challengeTotal }, (_, i) => challengeApps[i]);

  return (
    <Section id="challenge" aria-labelledby="challenge-title">
      <SectionHeader id="challenge-title" index="02" label={t.label} title={t.title} intro={t.body} />
      <ol className="reveal grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {slots.map((app, i) => {
          const number = String(i + 1).padStart(2, "0");
          return app ? (
            <li key={number} className="col-span-2 sm:col-span-1">
              <Link
                href={`/${locale}/work/${app.slug}`}
                className="press flex h-full min-h-36 sm:min-h-44 flex-col justify-between gap-6 rounded-md border border-accent/60 bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="flex items-center justify-between font-mono text-xs text-muted">
                  {number}
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-accent-ink">{t.shipped}</span>
                </span>
                <span className="font-serif text-3xl">{app.name}</span>
              </Link>
            </li>
          ) : (
            <li
              key={number}
              className="flex min-h-36 flex-col justify-between gap-6 rounded-md border border-dashed border-line-strong p-5"
            >
              <span className="font-mono text-xs text-muted">{number}</span>
              <span className="flex flex-col gap-1">
                <span className="font-serif text-2xl text-ink-soft">{t.next}</span>
                <span className="text-sm text-muted">{t.planned}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
