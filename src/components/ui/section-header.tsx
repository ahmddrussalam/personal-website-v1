type Props = { index: string; label: string; title: string; intro?: string; id: string };

/** Numbered section heading: "01 — Selected work" above a large serif title. */
export function SectionHeader({ index, label, title, intro, id }: Props) {
  return (
    <div className="reveal flex flex-col gap-5 lg:grid lg:grid-cols-12 lg:gap-6">
      <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase lg:col-span-3 lg:pt-4">
        <span className="text-accent">{index}</span> — {label}
      </p>
      <div className="flex flex-col gap-5 lg:col-span-9">
        <h2 id={id} className="reveal-title max-w-4xl font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-[1] tracking-[-0.015em] text-balance">
          {title}
        </h2>
        {intro ? <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p> : null}
      </div>
    </div>
  );
}
