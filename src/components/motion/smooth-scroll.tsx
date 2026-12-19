"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Smooth wheel scrolling with Lenis, on mouse/trackpad devices only.
 * Phones keep their native scroll (it already feels right and costs nothing).
 * Off with reduced motion. Stops by itself while a menu or lightbox locks the page.
 */
export function SmoothScroll() {
  useEffect(() => {
    const fine = matchMedia("(pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const sync = () => {
      const wanted = fine.matches && !reduced.matches;
      if (wanted && !lenis) {
        lenis = new Lenis({ autoRaf: true, autoToggle: true, anchors: { offset: -80 }, stopInertiaOnNavigate: true, lerp: 0.12 });
      } else if (!wanted && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    sync();
    // The intro plays once; clear its flag so later page visits don't wait for it.
    const introDone = window.setTimeout(() => document.documentElement.removeAttribute("data-intro"), 3000);
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      lenis?.destroy();
      window.clearTimeout(introDone);
    };
  }, []);

  return null;
}
