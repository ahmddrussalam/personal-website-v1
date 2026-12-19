import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { workflow } from "@/content/workflow";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { locale: Locale; dict: Dictionary };

export function WorkflowSection({ locale, dict }: Props) {
  const t = dict.home.workflow;
  return (
    <Section id="workflow" aria-labelledby="workflow-title">
      <SectionHeader id="workflow-title" index="04" label={t.label} title={t.title} intro={t.intro} />
      <ol className="reveal grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {workflow.map((step, i) => (
          <li
            key={step.title.en}
            className="flex flex-col gap-4 bg-bg p-6 sm:p-7"
          >
            <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-[28px] leading-tight">{pick(step.title, locale)}</h3>
            <p className="leading-relaxed text-ink-soft">{pick(step.body, locale)}</p>
            <p className="mt-auto pt-2 text-sm leading-relaxed text-muted">
              <span className="font-mono text-[11px] tracking-[0.1em] text-ink-soft uppercase">{t.proof}: </span>
              {pick(step.evidence, locale)}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
