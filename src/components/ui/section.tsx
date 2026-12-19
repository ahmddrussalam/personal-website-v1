import type { ComponentProps } from "react";
import { Container } from "./container";

/** A home-page band: top rule, generous vertical rhythm. */
export function Section({ className = "", children, ...props }: ComponentProps<"section">) {
  return (
    <section className={`border-t border-line py-24 sm:py-28 lg:py-36 ${className}`} {...props}>
      <Container className="flex flex-col gap-14 lg:gap-20">{children}</Container>
    </section>
  );
}
