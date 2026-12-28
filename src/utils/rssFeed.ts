import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "@/config";
import { getEntryPath } from "./contentEntry";
import getSortedPosts from "./getSortedPosts";

const FEEDS = {
  it: { path: "/rss.xml", home: "/", title: SITE.title, description: SITE.desc },
  en: {
    path: "/en/rss.xml",
    home: "/en/",
    title: `${SITE.title} (English)`,
    description: "Apps and websites. Clean code, clear ideas.",
  },
} as const;

type FeedLang = keyof typeof FEEDS;

/** Address and title of the feed in the language of the page. */
export const getFeed = (lang: FeedLang) => FEEDS[lang];

/** The RSS feed of the articles in one language. */
export async function rssFeed(lang: FeedLang) {
  const [blogPosts, galleryPosts] = await Promise.all([
    getCollection(lang === "en" ? "blogEn" : "blog"),
    SITE.showGalleries && SITE.showGalleriesInIndex
      ? getCollection("galleries")
      : Promise.resolve([]),
  ]);
  const feed = FEEDS[lang];
  return rss({
    title: feed.title,
    description: feed.description,
    site: new URL(feed.home, SITE.website),
    customData: `<language>${lang}</language>`,
    items: getSortedPosts([...blogPosts, ...galleryPosts]).map(entry => ({
      link: new URL(getEntryPath(entry), SITE.website).href,
      title: entry.data.title,
      description: entry.data.description,
      pubDate: new Date(
        "modDatetime" in entry.data && entry.data.modDatetime
          ? entry.data.modDatetime
          : entry.data.pubDatetime
      ),
    })),
  });
}
