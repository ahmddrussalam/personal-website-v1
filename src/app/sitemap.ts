import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { caseStudies } from "@/content/case-studies";
import { posts } from "@/content/devlog";
import { locales } from "@/i18n/config";

/** Every page in both languages, each pointing at its translation. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/work",
    ...Object.keys(caseStudies).map((slug) => `/work/${slug}`),
    "/about",
    "/devlog",
    ...posts.map((post) => `/devlog/${post.slug}`),
    "/beyond-code",
  ];

  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
      },
    })),
  );
}
