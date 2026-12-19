import { AboutSection } from "@/components/home/about-section";
import { ChallengeSection } from "@/components/home/challenge-section";
import { ContactSection } from "@/components/home/contact-section";
import { DevlogSection } from "@/components/home/devlog-section";
import { Hero } from "@/components/home/hero";
import { Marquee } from "@/components/home/marquee";
import { SkillsSection } from "@/components/home/skills-section";
import { WorkSection } from "@/components/home/work-section";
import { WorkflowSection } from "@/components/home/workflow-section";
import { site } from "@/config/site";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { PageTransition } from "@/components/motion/page-transition";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  // Structured data so search engines know this page is about a person.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: site.handle,
    url: `${site.url}/${locale}`,
    jobTitle: "Full-stack web developer",
    address: { "@type": "PostalAddress", addressLocality: "Jambi", addressCountry: "ID" },
    sameAs: [site.socials.github, site.socials.linkedin],
    knowsAbout: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript"],
  };

  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <>
      <Hero locale={locale} dict={dict} />
      <WorkSection locale={locale} dict={dict} />
      <Marquee dict={dict} />
      <ChallengeSection locale={locale} dict={dict} />
      <AboutSection locale={locale} dict={dict} />
      <WorkflowSection locale={locale} dict={dict} />
      <SkillsSection locale={locale} dict={dict} />
      <DevlogSection locale={locale} dict={dict} />
      <ContactSection dict={dict} />
    </>
    </PageTransition>
  );
}
