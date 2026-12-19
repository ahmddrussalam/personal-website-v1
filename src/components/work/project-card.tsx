import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Tilt } from "@/components/motion/tilt";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

const imageClass =
  "aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]";

export function ProjectCard({
  project,
  locale,
  dict,
  index,
  headingLevel = "h3",
}: {
  project: Project;
  locale: Locale;
  dict: Dictionary;
  index: number;
  /** h3 under a section heading (home), h2 directly under the page title (/work). */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const t = dict.home.work;
  const reversed = index % 2 === 1;
  const caseStudy = `/${locale}/work/${project.slug}`;

  return (
    <article className="reveal grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-6">
      <Tilt className={`lg:col-span-7 ${reversed ? "lg:order-2 lg:col-start-6" : ""}`}>
      <Link
        href={caseStudy}
        tabIndex={-1}
        aria-hidden="true"
        data-cursor={t.view}
        className="reveal-media press group block overflow-hidden rounded-md border border-line bg-surface"
      >
        <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
        <div>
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
        </div>
        </ViewTransition>
      </Link>
      </Tilt>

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
        <Heading className="font-serif text-5xl leading-none sm:text-6xl">
          <Link href={caseStudy} transitionTypes={["nav-forward"]} className="transition-colors hover:text-accent">
            {project.name}
          </Link>
        </Heading>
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
