import type { MetadataRoute } from "next";
import { GUIDE_PAGES } from "@/content/seo/guides";
import { loadHomeModifiedDay } from "@/lib/seo/home-modified";
import { SITE_URL } from "@/lib/seo/site";

// Home + the 6 indexable guides (lastModified = the guide's reviewedOn). The 4 offers pages are noindex and a
// sitemap must not list noindex URLs. The home lastModified is the later of the home content date and the latest active-offer update (see dates.ts).
// Re-read at most once an hour. loadHomeModifiedDay never throws: on a failed read the home lastmod falls back to HOME_CONTENT_UPDATED for up to one hour.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: `${SITE_URL}/`, lastModified: await loadHomeModifiedDay() },
    ...GUIDE_PAGES.map((g) => ({ url: `${SITE_URL}${g.path}`, lastModified: g.reviewedOn })),
  ];
}
