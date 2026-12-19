import type { Localized } from "@/i18n/localized";

/**
 * Personal photos for Beyond Code.
 * To add one: put the file in public/images/gallery/ and add an entry here.
 * width/height are the photo's real pixel size (keeps the layout from jumping).
 */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption?: Localized;
  place?: string;
};

export const photos: Photo[] = [];

/** Shown while `photos` is empty, so the layout is visible. Sizes vary on purpose (masonry). */
export const placeholderRatios = ["4/5", "3/2", "1/1", "3/4", "16/10", "4/5"];
