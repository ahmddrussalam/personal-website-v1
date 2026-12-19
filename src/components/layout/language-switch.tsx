"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

type Props = { locale: Locale; label: string; switchTo: string; className?: string };

/** Links to the same page in the other language and remembers the choice. */
export function LanguageSwitch({ locale, label, switchTo, className = "" }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const other: Locale = locale === "en" ? "id" : "en";
  const target = pathname.replace(/^\/(en|id)(?=\/|$)/, `/${other}`);

  return (
    <Link
      href={target}
      // No prefetch: the switch is rarely used, and prefetching a 404 page loops in Next 16.
      prefetch={false}
      hrefLang={other}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${other}; path=/; max-age=31536000; SameSite=Lax`;
      }}
      title={label}
      className={`press inline-flex h-11 items-center gap-1.5 rounded-full border border-line-strong/70 px-4 font-mono text-[13px] tracking-wide transition-colors hover:border-ink-soft ${className}`}
    >
      {/* The visible "EN / ID" is part of the accessible name, so voice control ("click EN ID") works. */}
      <span className={locale === "en" ? "text-ink" : "text-muted"}>EN</span>
      <span className="text-muted">/</span>
      <span className={locale === "id" ? "text-ink" : "text-muted"}>ID</span>
      <span className="sr-only" lang={other}>
        : {switchTo}
      </span>
    </Link>
  );
}
