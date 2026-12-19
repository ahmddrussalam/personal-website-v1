import { myzflow } from "./myzflow";
import type { CaseStudy } from "./types";
import { videobelajar } from "./videobelajar";

export const caseStudies: Record<string, CaseStudy> = { myzflow, videobelajar };
export type { CaseStudy, CaseSection, CaseImage } from "./types";
