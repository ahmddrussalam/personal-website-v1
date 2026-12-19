"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { NavKey } from "@/config/nav";
import type { Locale } from "@/i18n/config";
import { LanguageSwitch } from "./language-switch";
import { NavLinks } from "./nav-links";

type Props = {
  locale: Locale;
  labels: Record<NavKey, string>;
  openLabel: string;
  closeLabel: string;
  language: { label: string; switchTo: string };
  email: string;
  navLabel: string;
};

/**
 * Full-screen menu for phones and small tablets.
 * Uses the native <dialog>: focus stays inside, Escape closes it,
 * and the page behind cannot be clicked or read by screen readers.
 */
export function MobileMenu({ locale, labels, openLabel, closeLabel, language, email, navLabel }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  const open = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  // Close when the route changes (e.g. after tapping a link).
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={openLabel}
        aria-haspopup="dialog"
        className="press grid size-11 place-items-center rounded-full border border-line-strong/70 lg:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      <dialog
        ref={dialog}
        onClose={() => {
          document.documentElement.style.overflow = "";
        }}
        className="dialog-fade m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink backdrop:bg-transparent open:flex open:flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <span className="font-mono text-[15px]">
            m7ynzla<span className="text-accent">.</span>
          </span>
          <button
            type="button"
            onClick={close}
            aria-label={closeLabel}
            autoFocus
            className="grid size-11 place-items-center rounded-full border border-line-strong/70"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav aria-label={navLabel} className="flex flex-1 flex-col justify-center px-5 sm:px-8">
          <NavLinks
            locale={locale}
            labels={labels}
            onNavigate={close}
            className="flex flex-col gap-1"
            linkClassName="menu-link block py-2 font-serif text-[clamp(2.5rem,11vw,4rem)] leading-[1.05] text-ink-soft"
          />
        </nav>

        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-5 sm:px-8">
          <a href={`mailto:${email}`} className="truncate text-sm text-muted hover:text-ink">
            {email}
          </a>
          <LanguageSwitch locale={locale} label={language.label} switchTo={language.switchTo} />
        </div>
      </dialog>
    </>
  );
}
