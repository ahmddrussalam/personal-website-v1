import { Hero } from "@/components/home/hero";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <>
      <Hero locale={locale} dict={dict} />
      {/* Milestone 2 adds: Selected Work, 5 Apps Challenge, About, Workflow, Skills, Devlog, Contact. */}
      <div id="workflow" />
      <div id="contact" />
    </>
  );
}
