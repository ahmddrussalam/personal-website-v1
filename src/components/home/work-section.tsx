import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { ProjectCard } from "@/components/work/project-card";
import { featuredProjects } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { locale: Locale; dict: Dictionary };

export function WorkSection({ locale, dict }: Props) {
  const t = dict.home.work;
  return (
    <Section id="work" aria-labelledby="work-title">
      <SectionHeader id="work-title" index="01" label={t.label} title={t.title} />
      <div className="flex flex-col gap-24 lg:gap-32">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} locale={locale} dict={dict} index={i} />
        ))}
      </div>
      <div>
        <ArrowLink href={`/${locale}/work`}>{t.all}</ArrowLink>
      </div>
    </Section>
  );
}
