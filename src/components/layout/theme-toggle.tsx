"use client";

import { useLayoutEffect } from "react";

type Props = { toLight: string; toDark: string };

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/**
 * Both icons and both labels are rendered; CSS shows the one that matches
 * the theme. The server and the browser render the same markup, so there is
 * no hydration mismatch and no flash.
 */
export function ThemeToggle({ toLight, toDark }: Props) {
  // Dev Strict Mode resets <html> attributes on remount; put the theme back.
  useLayoutEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
    }
    document.documentElement.classList.add("theme-ready");
  }, []);

  function toggle() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="group grid size-11 place-items-center rounded-full border border-line-strong/70 text-ink transition-colors hover:border-ink-soft"
    >
      <span className="sr-only in-data-[theme=light]:hidden">{toLight}</span>
      <span className="sr-only hidden in-data-[theme=light]:inline">{toDark}</span>
      {/* Sun: shown in dark mode (click for light). */}
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px] in-data-[theme=light]:hidden" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      {/* Moon: shown in light mode (click for dark). */}
      <svg aria-hidden="true" viewBox="0 0 24 24" className="hidden size-[18px] in-data-[theme=light]:block" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
      </svg>
    </button>
  );
}
