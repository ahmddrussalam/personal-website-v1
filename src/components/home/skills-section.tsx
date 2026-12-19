import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { learningNext, skillGroups } from "@/content/skills";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { locale: Locale; dict: Dictionary };

export function SkillsSection({ locale, dict }: Props) {
  const t = dict.home.skills;
  return (
    <Section id="skills" aria-labelledby="skills-title">
      <SectionHeader id="skills-title" index="05" label={t.label} title={t.title} intro={t.intro} />
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
        {skillGroups.map((group) => (
          <div key={group.id} className="reveal flex flex-col gap-4 border-t border-line pt-6 lg:col-span-4">
            <h3 className="font-serif text-3xl">{pick(group.title, locale)}</h3>
            <p className="text-sm text-muted">{pick(group.note, locale)}</p>
            <ul className="flex flex-wrap gap-2 pt-1">
              {group.items.map((item) => (
                <li
                  key={item}
                  className={`rounded-full border px-3.5 py-1.5 text-[15px] ${group.id === "comfortable" ? "border-accent/60 text-ink" : "border-line text-ink-soft"}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="flex flex-wrap items-baseline gap-x-4 gap-y-2 text-ink-soft">
        <span className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{t.next}</span>
        {pick(learningNext, locale).join(" · ")}
      </p>
    </Section>
  );
}
