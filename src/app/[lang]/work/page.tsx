import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageIntro } from "@/components/ui/page-intro";
import { ExperimentCard } from "@/components/work/experiment-card";
import { ProjectCard } from "@/components/work/project-card";
import { experiments } from "@/content/experiments";
import { featuredProjects } from "@/content/projects";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { PageTransition } from "@/components/motion/page-transition";
import { localeAlternates } from "@/i18n/alternates";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  const locale = await getLocale();
  return { title: dict.pages.work.title, description: dict.pages.work.intro, alternates: localeAlternates(locale, `/work`) };
}

export default async function WorkPage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const t = dict.workPage;

  return (
    <PageTransition>
    <>
      <PageIntro eyebrow={t.featured} title={dict.pages.work.title} intro={dict.pages.work.intro} />
      <Container className="flex flex-col gap-24 pb-24 lg:gap-32 lg:pb-36">
        {featuredProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} locale={locale} dict={dict} index={i} headingLevel="h2" />
        ))}
      </Container>
      <section aria-labelledby="experiments-title" className="border-t border-line py-24 lg:py-32">
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-4">
            <h2 id="experiments-title" className="font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-none">{t.experiments}</h2>
            <p className="max-w-xl text-lg text-ink-soft">{t.experimentsIntro}</p>
          </div>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {experiments.map((item) => (
              <li key={item.name} className="reveal">
                <ExperimentCard item={item} locale={locale} dict={dict} />
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
    </PageTransition>
  );
}
