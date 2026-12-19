import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * A slow band of words between sections. Two identical copies slide left, so
 * the loop never shows a gap. Screen readers hear the words once.
 * Pauses on hover; stands still with reduced motion.
 */
export function Marquee({ dict }: { dict: Dictionary }) {
  const items = dict.home.marquee;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center font-serif text-[clamp(2rem,5vw,3.75rem)] whitespace-nowrap text-ink-soft italic">
          <span className="px-6 sm:px-10">{item}</span>
          <span aria-hidden="true" className="text-accent not-italic">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden border-t border-line py-8 sm:py-10">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
