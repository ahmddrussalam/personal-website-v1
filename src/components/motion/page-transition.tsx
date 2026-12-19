import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content. On navigation the old page fades out and the new
 * one fades in with a small rise (CSS in globals.css). The header is anchored
 * and does not move. Browsers without View Transitions simply switch pages.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
