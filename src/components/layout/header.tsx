import Link from "next/link";
import type { NavKey } from "@/config/nav";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { LanguageSwitch } from "./language-switch";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

type Props = { locale: Locale; dict: Dictionary };

export function Header({ locale, dict }: Props) {
  const labels: Record<NavKey, string> = {
    work: dict.nav.work,
    about: dict.nav.about,
    workflow: dict.nav.workflow,
    devlog: dict.nav.devlog,
    beyondCode: dict.nav.beyondCode,
    contact: dict.nav.contact,
  };

  return (
    <header style={{ viewTransitionName: "site-header" }} className="sticky top-0 z-40 border-b border-transparent bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-18 max-w-[90rem] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 xl:px-18">
        <Link href={`/${locale}`} className="font-mono text-[15px] tracking-[0.02em]" aria-label={`${site.handle}, ${dict.nav.home}`}>
          {site.handle}
          <span className="text-accent">.</span>
        </Link>

        <nav aria-label={dict.nav.main} className="hidden lg:block">
          <NavLinks locale={locale} labels={labels} className="flex items-center gap-9 text-[15px] text-ink-soft" />
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitch locale={locale} label={dict.language.label} switchTo={dict.language.switchTo} className="max-[22.5rem]:hidden" />
          <ThemeToggle toLight={dict.theme.toLight} toDark={dict.theme.toDark} />
          <MobileMenu
            locale={locale}
            labels={labels}
            openLabel={dict.nav.openMenu}
            closeLabel={dict.nav.closeMenu}
            language={dict.language}
            email={site.email}
            navLabel={dict.nav.main}
          />
        </div>
      </div>
      {/* Reading progress: fills as you scroll (CSS only). */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-accent" />
    </header>
  );
}
