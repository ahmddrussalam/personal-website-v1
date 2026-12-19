import { ArrowLink } from "@/components/ui/arrow-link";
import { Tag } from "@/components/ui/tag";
import type { CaseSection } from "@/content/case-studies";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { section: CaseSection; index: number; locale: Locale; dict: Dictionary };

/** Renders one case-study block. Label column on the left, content on the right. */
export function CaseSectionBlock({ section, index, locale, dict }: Props) {
  const title = pick(section.title, locale);
  const headingId = `cs-${section.id}`;

  return (
    <section aria-labelledby={headingId} className="reveal grid grid-cols-1 gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <p className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</p>
        <h2 id={headingId} className="mt-3 font-serif text-4xl leading-tight lg:sticky lg:top-28">{title}</h2>
      </div>

      <div className="flex flex-col gap-6 lg:col-span-7 lg:col-start-6">
        {"intro" in section && section.intro ? (
          <p className="text-lg leading-relaxed text-ink-soft">{pick(section.intro, locale)}</p>
        ) : null}

        {section.kind === "text" || section.kind === "note"
          ? pick(section.paragraphs, locale).map((p) => (
              <p
                key={p.slice(0, 24)}
                className={`text-lg leading-relaxed ${section.kind === "note" ? "border-l-2 border-accent pl-5 text-ink" : "text-ink-soft"}`}
              >
                {p}
              </p>
            ))
          : null}

        {section.kind === "list" ? (
          <ul className="flex flex-col">
            {pick(section.items, locale).map((item) => (
              <li key={item.slice(0, 24)} className="flex gap-4 border-b border-line py-4 text-[17px] leading-relaxed text-ink-soft last:border-b-0">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        {section.kind === "pairs" ? (
          <dl className="flex flex-col gap-8">
            {section.pairs.map((pair) => (
              <div key={pair.problem.en} className="flex flex-col gap-2 rounded-md border border-line bg-surface p-6">
                <dt className="font-serif text-2xl text-ink">{pick(pair.problem, locale)}</dt>
                <dd className="leading-relaxed text-ink-soft">{pick(pair.solution, locale)}</dd>
              </div>
            ))}
          </dl>
        ) : null}

        {section.kind === "timeline" ? (
          <ol className="relative flex flex-col gap-10 border-l border-line-strong pl-8">
            {section.versions.map((v) => (
              <li key={v.version} className="relative flex flex-col gap-3">
                <span aria-hidden="true" className="absolute top-2 -left-[37px] size-2.5 rounded-full border-2 border-bg bg-accent" />
                <p className="font-mono text-xs tracking-[0.1em] text-accent uppercase">{v.version}</p>
                <h3 className="font-serif text-3xl leading-tight">{pick(v.title, locale)}</h3>
                <p className="leading-relaxed text-ink-soft">{pick(v.body, locale)}</p>
                <ul className="flex flex-wrap gap-2" aria-label={dict.workPage.stack}>
                  {v.stack.map((s) => (
                    <Tag key={s}>{s}</Tag>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-x-6">
                  {v.links.live ? <ArrowLink href={v.links.live} external>{dict.home.work.live}</ArrowLink> : null}
                  {v.links.code ? <ArrowLink href={v.links.code} external>{dict.home.work.code}</ArrowLink> : null}
                </div>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  );
}
