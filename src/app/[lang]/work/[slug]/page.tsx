import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Container } from "@/components/ui/container";
import { CaseSectionBlock } from "@/components/work/case-section";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

/** Only the generated paths exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

function find(slug: string) {
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];
  return project && study ? { project, study } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = find(slug);
  if (!found) return {};
  const locale = await getLocale();
  const description = pick(found.project.summary, locale);
  return {
    title: found.project.name,
    description,
    alternates: localeAlternates(locale, `/work/${slug}`),
    openGraph: { title: found.project.name, description, images: [{ url: found.project.cover.src }] },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const found = find(slug);
  if (!found) notFound();
  const { project, study } = found;
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.workPage;

  const featured = projects.filter((p) => caseStudies[p.slug]);
  const next = featured[(featured.findIndex((p) => p.slug === slug) + 1) % featured.length];

  const meta = [
    { label: t.role, value: pick(study.role, locale) },
    { label: t.status, value: pick(study.status, locale) },
    { label: t.stack, value: project.stack.join(", ") },
  ];

  return (
    <PageTransition>
    <article>
      <Container className="flex flex-col gap-10 pt-12 pb-16 sm:pt-16 lg:pt-20">
        <Link href={`/${locale}/work`} className="inline-flex min-h-11 w-fit items-center gap-2 font-mono text-xs tracking-[0.1em] text-muted uppercase hover:text-ink">
          <span aria-hidden="true">←</span> {t.back}
        </Link>
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs tracking-[0.1em] text-muted uppercase">
            {pick(project.kind, locale)} · {project.year}
          </p>
          <h1 className="font-serif text-[clamp(4rem,13vw,10rem)] leading-[0.9] tracking-[-0.02em]">{project.name}</h1>
          <p className="max-w-3xl text-xl leading-relaxed text-ink-soft sm:text-2xl">{pick(project.summary, locale)}</p>
        </div>
        <dl className="grid grid-cols-1 gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label} className="flex flex-col gap-1.5">
              <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">{m.label}</dt>
              <dd className="text-ink">{m.value}</dd>
            </div>
          ))}
          <div className="flex flex-col gap-1.5">
            <dt className="font-mono text-xs tracking-[0.1em] text-muted uppercase">{t.links}</dt>
            <dd className="flex flex-wrap gap-x-5">
              {project.links.live ? <ArrowLink href={project.links.live} external>{dict.home.work.live}</ArrowLink> : null}
              {project.links.code ? <ArrowLink href={project.links.code} external>{dict.home.work.code}</ArrowLink> : null}
            </dd>
          </div>
        </dl>
      </Container>

      <Container>
        <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
        <div className="overflow-hidden rounded-md border border-line bg-surface">
          <Image
            src={project.cover.src}
            width={project.cover.width}
            height={project.cover.height}
            alt={pick(project.cover.alt, locale)}
            sizes="(min-width: 1440px) 1300px, 100vw"
            priority
            className={`w-full ${project.coverLight ? "in-data-[theme=light]:hidden" : ""}`}
          />
          {project.coverLight ? (
            <Image
              src={project.coverLight}
              width={project.cover.width}
              height={project.cover.height}
              alt={pick(project.cover.alt, locale)}
              sizes="(min-width: 1440px) 1300px, 100vw"
              className="hidden w-full in-data-[theme=light]:block"
            />
          ) : null}
        </div>
        </ViewTransition>
      </Container>

      <Container className="flex flex-col gap-20 py-24 lg:gap-28 lg:py-32">
        {study.sections.map((section, i) => (
          <CaseSectionBlock key={section.id} section={section} index={i} locale={locale} dict={dict} />
        ))}

        {study.gallery.length ? (
          <section aria-labelledby="cs-gallery" className="flex flex-col gap-8 border-t border-line pt-10">
            <h2 id="cs-gallery" className="font-serif text-4xl">{t.gallery}</h2>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-12">
              {study.gallery.map((img) => (
                <li key={img.src} className={img.phone ? "col-span-1 lg:col-span-3" : "col-span-2 lg:col-span-6"}>
                  <figure className="flex flex-col gap-3">
                    <Image
                      src={img.src}
                      width={img.width}
                      height={img.height}
                      alt={pick(img.alt, locale)}
                      sizes={img.phone ? "(min-width: 1024px) 22vw, 50vw" : "(min-width: 1024px) 45vw, 100vw"}
                      className="w-full rounded-md border border-line"
                    />
                    {img.caption ? <figcaption className="font-mono text-xs text-muted">{pick(img.caption, locale)}</figcaption> : null}
                  </figure>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </Container>

      {next && next.slug !== slug ? (
        <Link href={`/${locale}/work/${next.slug}`} className="group block border-t border-line">
          <Container className="flex flex-col gap-3 py-20 lg:py-28">
            <span className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{t.next}</span>
            <span className="font-serif text-[clamp(3rem,9vw,7rem)] leading-none transition-colors group-hover:text-accent">
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </Container>
        </Link>
      ) : null}
    </article>
    </PageTransition>
  );
}
