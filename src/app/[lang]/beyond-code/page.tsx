import type { Metadata } from "next";
import { PageIntro } from "@/components/ui/page-intro";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary();
  return { title: dict.pages.beyondCode.title, description: dict.pages.beyondCode.intro };
}

export default async function Page() {
  const dict = await getDictionary();
  const page = dict.pages.beyondCode;
  return <PageIntro title={page.title} intro={page.intro} note={dict.pages.inProgress} />;
}
