/**
 * Platforms of an app, read from its tags, and the short one-line subtitle used by the app tiles.
 */
export type Platform = "mac" | "ios" | "android" | "kindle" | "web";

const TAG_TO_PLATFORM: Record<string, Platform> = {
  macOS: "mac",
  iOS: "ios",
  Android: "android",
  Kindle: "kindle",
  WordPress: "web",
};

export const PLATFORM_ORDER: Platform[] = ["mac", "ios", "android", "kindle", "web"];

export const PLATFORM_LABELS: Record<"it" | "en", Record<Platform, string>> = {
  it: { mac: "Mac", ios: "iPhone e iPad", android: "Android", kindle: "Kindle", web: "Web" },
  en: { mac: "Mac", ios: "iPhone and iPad", android: "Android", kindle: "Kindle", web: "Web" },
};

export const getPlatforms = (tags: readonly string[] = []): Platform[] => {
  const found = new Set(tags.map(tag => TAG_TO_PLATFORM[tag]).filter(Boolean));
  return PLATFORM_ORDER.filter(platform => found.has(platform));
};

/**
 * The part of seoTitle after the colon, without the platforms ("per Mac, iPhone e iPad"):
 * a tile has room for one short line. Falls back to the description.
 */
export const projectSubtitle = (seoTitle: string | undefined, description: string): string => {
  const short = seoTitle?.includes(":")
    ? seoTitle
        .slice(seoTitle.indexOf(":") + 1)
        .replace(/\s+(per|su|for|on)\s+(Mac|iPhone|iPad|Android|Kindle)\b.*$/i, "")
        .trim()
    : description;
  // Capital first letter, but not for names like "eD2k" that have their own case
  return /^[a-z]{2}/.test(short) ? short.charAt(0).toUpperCase() + short.slice(1) : short;
};

/** Apps shown first, in this order, on the home page and in the app list. */
export const PINNED_PROJECT_IDS = [
  "portus", "nabu", "tonalis", "lectio", "excubia", "charta",
  "omnipeer", "documenta", "archiva", "rexif", "codevault", "rmux",
];

export const sortProjects = <T extends { id: string; data: { pubDatetime: Date } }>(projects: T[]): T[] => {
  const rank = (id: string) => {
    const index = PINNED_PROJECT_IDS.indexOf(id);
    return index === -1 ? PINNED_PROJECT_IDS.length : index;
  };
  return [...projects].sort(
    (a, b) => rank(a.id) - rank(b.id) || b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime()
  );
};
