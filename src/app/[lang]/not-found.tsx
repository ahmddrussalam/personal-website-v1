import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary();

  return (
    <Container className="flex min-h-[70dvh] flex-col justify-center gap-6 py-24">
      <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">404</p>
      <h1 className="max-w-3xl font-serif text-[clamp(3rem,9vw,7rem)] leading-[0.95] tracking-[-0.02em]">{dict.notFound.title}</h1>
      <p className="max-w-md text-lg text-ink-soft">{dict.notFound.body}</p>
      <Link href={`/${locale}`} className="inline-flex h-13 w-fit items-center rounded-full bg-ink px-7 font-semibold text-bg">
        {dict.notFound.home}
      </Link>
    </Container>
  );
}
