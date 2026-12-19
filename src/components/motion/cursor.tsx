"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A soft ring that follows the mouse, grows over links and buttons, and
 * shows a label over elements with data-cursor="…". Decoration only: the real
 * cursor stays visible, so nothing depends on it. Desktop only, off with
 * reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = matchMedia("(pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setEnabled(fine.matches && !reduced.matches);
    sync();
    fine.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = ring.current;
    if (!enabled || !el) return;
    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let raf = 0;

    const tick = () => {
      pos.x += (pos.tx - pos.x) * 0.22;
      pos.y += (pos.ty - pos.y) * 0.22;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      el.dataset.visible = "true";
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, [role=button], input, textarea, label");
      el.dataset.state = labelled ? "label" : interactive ? "hover" : "idle";
      el.dataset.label = labelled?.dataset.cursor ?? "";
    };
    const onLeave = () => {
      el.dataset.visible = "false";
    };

    raf = requestAnimationFrame(tick);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div
      ref={ring}
      aria-hidden="true"
      data-visible="false"
      data-state="idle"
      className="cursor-ring pointer-events-none fixed top-0 left-0 z-[60]"
    />
  );
}
