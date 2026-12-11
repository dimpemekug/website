import { pageIndex } from "./pageIndex";

/**
 * The app whose guide changed last, from the same dates as the sitemap (last commit of each page,
 * or `lastModified` in its frontmatter). Null without git history.
 */
export const latestGuideProject = (lang: "it" | "en"): string | null => {
  const prefix = lang === "en" ? "/en/projects/" : "/progetti/";
  let latest: { project: string; date: string } | null = null;
  for (const [path, date] of pageIndex().lastmod) {
    const match = path.startsWith(prefix) && path.slice(prefix.length).match(/^([^/]+)\/docs\//);
    if (match && (!latest || date > latest.date)) latest = { project: match[1], date };
  }
  return latest?.project ?? null;
};
