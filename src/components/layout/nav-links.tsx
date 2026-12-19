"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeHref, navItems, type NavKey } from "@/config/nav";

type Props = {
  locale: string;
  labels: Record<NavKey, string>;
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
};

/** The nav list. Marks the current page with aria-current. */
export function NavLinks({ locale, labels, className = "", linkClassName = "", onNavigate }: Props) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {navItems.map((item) => {
        const href = localeHref(locale, item.href);
        const current = !item.href.startsWith("#") && pathname?.startsWith(href);
        return (
          <li key={item.key}>
            <Link
              href={href}
              aria-current={current ? "page" : undefined}
              onClick={onNavigate}
              className={`transition-colors hover:text-ink aria-[current=page]:text-ink ${linkClassName}`}
            >
              {labels[item.key]}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
