import Link from "next/link";

type Props = { href: string; children: React.ReactNode; external?: boolean };

/** Underlined text link with an arrow. External links open in a new tab. */
export function ArrowLink({ href, children, external }: Props) {
  const className =
    "group inline-flex min-h-11 items-center gap-2 text-[15px] text-ink transition-colors hover:text-accent";
  const content = (
    <>
      <span className="border-b border-line-strong pb-0.5 group-hover:border-accent">{children}</span>
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5">
        {external ? <path d="M5 11l6-6M6 5h5v5" /> : <path d="M3 8h10M9 4l4 4-4 4" />}
      </svg>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
