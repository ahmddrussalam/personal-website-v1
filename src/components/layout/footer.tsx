import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/get-dictionary";

type Props = { dict: Dictionary };

export function Footer({ dict }: Props) {
  const links = [
    { label: "GitHub", href: site.socials.github },
    { label: "LinkedIn", href: site.socials.linkedin },
    { label: "Instagram", href: site.socials.instagram },
  ];

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12 xl:px-18">
        <div className="flex flex-col gap-3">
          <p className="font-serif text-3xl leading-tight">
            {site.handle}
            <span className="text-accent">.</span>
          </p>
          <p className="max-w-sm text-sm text-muted">{dict.footer.tagline}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{dict.footer.elsewhere}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="text-ink-soft transition-colors hover:text-ink">
                {dict.footer.email}
              </a>
            </li>
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-ink-soft transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a href="#top" className="self-start font-mono text-xs text-muted transition-colors hover:text-ink md:self-end">
          ↑ {dict.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
