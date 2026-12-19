import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.pages.devlog.title, description: dict.pages.devlog.intro };
}

export default async function Page() {
  const dict = await getDictionary();
  const page = dict.pages.devlog;
  return <PageIntro title={page.title} intro={page.intro} note={dict.pages.inProgress} />;
}
