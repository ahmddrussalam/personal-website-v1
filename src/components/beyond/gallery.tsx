"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { Photo } from "@/content/gallery";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { pick } from "@/i18n/localized";

type Props = { photos: Photo[]; placeholders: string[]; locale: Locale; t: Dictionary["beyond"] };

/** Locking the page also pauses smooth scrolling (Lenis autoToggle). */
function lockPageScroll(lock: boolean) {
  document.documentElement.style.overflow = lock ? "hidden" : "";
}

/**
 * Masonry grid (CSS columns) + a lightbox built on the native <dialog>.
 * Lightbox keys: ← → to move, Esc to close. On phones: swipe left or right.
 */
export function Gallery({ photos, placeholders, locale, t }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);

  if (!photos.length) {
    return (
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {placeholders.map((ratio, i) => (
          <li
            key={i}
            style={{ aspectRatio: ratio }}
            className="mb-3 grid break-inside-avoid place-items-center rounded-md border border-dashed border-line-strong font-mono text-xs text-muted sm:mb-4"
          >
            {t.placeholder}
          </li>
        ))}
      </ul>
    );
  }

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
    lockPageScroll(true);
  };
  const move = (step: number) => setIndex((i) => (i + step + photos.length) % photos.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };
  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  };

  const photo = photos[index];
  const counter = t.counter.replace("{current}", String(index + 1)).replace("{total}", String(photos.length));
  const iconButton =
    "grid size-12 place-items-center rounded-full border border-line-strong bg-bg/80 text-ink backdrop-blur transition-colors hover:border-ink-soft";

  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-4 lg:columns-3">
        {photos.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${t.open}: ${pick(p.alt, locale)}`}
              className="group block w-full overflow-hidden rounded-md border border-line"
            >
              <Image
                src={p.src}
                width={p.width}
                height={p.height}
                alt=""
                sizes="(min-width: 1024px) 33vw, 50vw"
                className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onKeyDown={onKeyDown}
        onClose={() => lockPageScroll(false)}
        aria-label={pick(photo.alt, locale)}
        className="dialog-fade m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink backdrop:bg-black/60 open:flex open:flex-col"
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <p className="font-mono text-xs text-muted" aria-live="polite">{counter}</p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label={t.close} autoFocus className={iconButton}>
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <figure
          className="relative flex min-h-0 flex-1 touch-pan-y flex-col items-center justify-center gap-4 px-5 pb-6 sm:px-24"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          <div className="relative h-full w-full">
            <Image key={photo.src} src={photo.src} alt={pick(photo.alt, locale)} fill sizes="100vw" className="object-contain" />
          </div>
          {photo.caption || photo.place ? (
            <figcaption className="text-center text-sm text-ink-soft">
              {photo.caption ? pick(photo.caption, locale) : null}
              {photo.caption && photo.place ? " · " : null}
              {photo.place ? <span className="text-muted">{photo.place}</span> : null}
            </figcaption>
          ) : null}
        </figure>

        {photos.length > 1 ? (
          <>
            <button type="button" onClick={() => move(-1)} aria-label={t.prev} className={`${iconButton} absolute top-1/2 left-4 hidden -translate-y-1/2 sm:grid`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" onClick={() => move(1)} aria-label={t.next} className={`${iconButton} absolute top-1/2 right-4 hidden -translate-y-1/2 sm:grid`}>
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </>
        ) : null}
      </dialog>
    </>
  );
}
