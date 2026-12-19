import type { Localized } from "@/i18n/localized";

export type CaseImage = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
  /** Phone screenshots are shown narrower. */
  phone?: boolean;
};

export type CaseVersion = {
  version: string;
  title: Localized;
  body: Localized;
  stack: string[];
  links: { live?: string; code?: string };
};

/** One block of a case study. Each kind renders differently. */
export type CaseSection =
  | { kind: "text"; id: string; title: Localized; paragraphs: Localized<string[]> }
  | { kind: "list"; id: string; title: Localized; intro?: Localized; items: Localized<string[]> }
  | { kind: "pairs"; id: string; title: Localized; intro?: Localized; pairs: { problem: Localized; solution: Localized }[] }
  | { kind: "timeline"; id: string; title: Localized; intro?: Localized; versions: CaseVersion[] }
  | { kind: "note"; id: string; title: Localized; paragraphs: Localized<string[]> };

export type CaseStudy = {
  slug: string;
  role: Localized;
  status: Localized;
  sections: CaseSection[];
  gallery: CaseImage[];
};
