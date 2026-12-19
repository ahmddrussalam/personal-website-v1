import { AboutSection } from "@/components/home/about-section";
import { ChallengeSection } from "@/components/home/challenge-section";
import { ContactSection } from "@/components/home/contact-section";
import { DevlogSection } from "@/components/home/devlog-section";
import { Hero } from "@/components/home/hero";
import { SkillsSection } from "@/components/home/skills-section";
import { WorkSection } from "@/components/home/work-section";
import { WorkflowSection } from "@/components/home/workflow-section";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { PageTransition } from "@/components/motion/page-transition";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <PageTransition>
    <>
      <Hero locale={locale} dict={dict} />
      <WorkSection locale={locale} dict={dict} />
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
