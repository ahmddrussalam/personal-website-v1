import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { Tag } from "@/components/ui/tag";
import { featuredProjects, type Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { locale: Locale; dict: Dictionary };

const imageClass =
  "aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]";

function ProjectCard({ project, locale, dict, index }: { project: Project; locale: Locale; dict: Dictionary; index: number }) {
  const t = dict.home.work;
  const reversed = index % 2 === 1;
  const caseStudy = `/${locale}/work/${project.slug}`;

  return (
    <article className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
      <Link
        href={caseStudy}
        tabIndex={-1}
        aria-hidden="true"
        className={`group block overflow-hidden rounded-md border border-line bg-surface lg:col-span-7 ${reversed ? "lg:order-2 lg:col-start-6" : ""}`}
      >
        <Image
          src={project.cover.src}
          width={project.cover.width}
          height={project.cover.height}
          alt={pick(project.cover.alt, locale)}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className={`${imageClass} ${project.coverLight ? "in-data-[theme=light]:hidden" : ""}`}
        />
        {project.coverLight ? (
          <Image
            src={project.coverLight}
            width={project.cover.width}
            height={project.cover.height}
            alt={pick(project.cover.alt, locale)}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className={`${imageClass} hidden in-data-[theme=light]:block`}
          />
        ) : null}
      </Link>

      <div className={`flex flex-col gap-5 lg:col-span-5 ${reversed ? "lg:order-1 lg:col-start-1 lg:pr-10" : "lg:pl-10"}`}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-[0.08em] text-muted uppercase">
          <span>{pick(project.kind, locale)}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
          {project.challenge ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="text-accent">{t.challengeBadge}</span>
            </>
          ) : null}
        </p>
        <h3 className="font-serif text-5xl leading-none sm:text-6xl">
          <Link href={caseStudy} className="transition-colors hover:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="text-[17px] leading-relaxed text-ink-soft">{pick(project.summary, locale)}</p>
        {project.honesty ? (
          <p className="border-l border-accent pl-4 text-sm leading-relaxed text-muted">{pick(project.honesty, locale)}</p>
        ) : null}
        <ul className="flex flex-wrap gap-2" aria-label={t.stack}>
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-7 gap-y-1 pt-1">
          <ArrowLink href={caseStudy}>{t.caseStudy}</ArrowLink>
          {project.links.live ? (
            <ArrowLink href={project.links.live} external>
              {t.live}
            </ArrowLink>
          ) : null}
          {project.links.code ? (
            <ArrowLink href={project.links.code} external>
              {t.code}
            </ArrowLink>
          ) : null}
        </div>
      </div>
    </article>
  );
}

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
