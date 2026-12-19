import type { ComponentProps } from "react";

/** The page's horizontal frame: one max width and side padding for every section. */
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12 xl:px-18 ${className}`} {...props} />;
}
