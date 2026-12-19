import { Container } from "./container";

type Props = { eyebrow?: string; title: string; intro: string; note?: string };

/** Heading block at the top of an inner page. */
export function PageIntro({ eyebrow, title, intro, note }: Props) {
  return (
    <Container className="flex flex-col gap-6 pt-16 pb-24 sm:pt-24 lg:pt-32">
      {eyebrow ? <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{eyebrow}</p> : null}
      <h1 className="font-serif text-[clamp(3.5rem,10vw,8rem)] leading-[0.95] tracking-[-0.02em]">{title}</h1>
      <p className="max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">{intro}</p>
      {note ? (
        <p className="mt-6 w-fit rounded-full border border-line px-4 py-2 font-mono text-xs text-muted">{note}</p>
      ) : null}
    </Container>
  );
}
