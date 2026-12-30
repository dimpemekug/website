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
  it: { mac: "Mac", ios: "iPhone e iPad", android: "Android", kindle: "Kindle", web: "WordPress" },
  en: { mac: "Mac", ios: "iPhone and iPad", android: "Android", kindle: "Kindle", web: "WordPress" },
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

/** Apps shown first, in this order, in the app list and beside the titles of the list and the 404 page. */
export const PINNED_PROJECT_IDS = [
  "recens", "portus", "nabu", "tonalis", "lectio", "excubia", "charta",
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

/** Add-ons for other apps: they have a page of their own but do not count as an app on the home page. */
const ADD_ON_PROJECT_IDS = ["manga-extensions"];

/** How many apps the home page shows. */
export const HOME_APPS = 16;

/**
 * The newest apps by publication date, for the home page. Nothing to maintain by hand: a newly
 * published app takes the first place and the oldest one drops out.
 */
export const getHomeApps = <T extends { id: string; data: { pubDatetime: Date } }>(projects: T[]): T[] =>
  projects
    .filter(project => !ADD_ON_PROJECT_IDS.includes(project.id))
    .sort((a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime() || a.id.localeCompare(b.id))
    .slice(0, HOME_APPS);

/** Kind of app, from the schema.org applicationCategory each app declares. */
export type AppType = "utilities" | "media" | "work" | "dev" | "fun" | "other";

const CATEGORY_TO_TYPE: Record<string, AppType> = {
  UtilitiesApplication: "utilities",
  MultimediaApplication: "media",
  BusinessApplication: "work",
  ProductivityApplication: "work",
  DeveloperApplication: "dev",
  EntertainmentApplication: "fun",
};

export const APP_TYPE_ORDER: AppType[] = ["utilities", "media", "work", "dev", "fun", "other"];

export const APP_TYPE_LABELS: Record<"it" | "en", Record<AppType, string>> = {
  it: { utilities: "Utilità", media: "Multimedia", work: "Lavoro", dev: "Sviluppo", fun: "Intrattenimento", other: "Altro" },
  en: { utilities: "Utilities", media: "Media", work: "Work", dev: "Development", fun: "Entertainment", other: "Other" },
};

export const getAppType = (category: string | undefined): AppType => CATEGORY_TO_TYPE[category ?? ""] ?? "other";

/** An app is available unless it is still in testing or coming soon. */
export const isAvailable = (data: { storeStatus?: string }) => !data.storeStatus;

/** sortProjects, with the apps you can get today before those still in testing or coming soon. */
export const sortAvailableFirst = <T extends { id: string; data: { pubDatetime: Date; storeStatus?: string } }>(
  projects: T[]
): T[] => {
  const sorted = sortProjects(projects);
  return [...sorted.filter(p => isAvailable(p.data)), ...sorted.filter(p => !isAvailable(p.data))];
};

// "Client FTP…" reads "Portus, client FTP…"; acronyms ("FTP, SFTP…") keep their capitals
export const lowerFirst = (text: string) => (/^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text);

/** How long an app is announced as new, counted from its publication to the build. */
export const NEW_APP_DAYS = 60;

/** The newest app, while it is still new: shown in the pill above the home and app list titles. */
export const getNewApp = <T extends { id: string; data: { title: string; seoTitle?: string; description: string; pubDatetime: Date } }>(
  projects: T[]
): { id: string; title: string; subtitle: string } | null => {
  const newest = [...projects].sort((a, b) => b.data.pubDatetime.getTime() - a.data.pubDatetime.getTime())[0];
  if (!newest || Date.now() - newest.data.pubDatetime.getTime() >= NEW_APP_DAYS * 24 * 60 * 60 * 1000) return null;
  return {
    id: newest.id,
    title: newest.data.title,
    subtitle: lowerFirst(projectSubtitle(newest.data.seoTitle, newest.data.description)),
  };
};

/**
 * The kinds the app list offers as filters: those with at least two apps. An app of a rarer kind
 * is filed under "other", so its kind link and filter still lead somewhere.
 */
export const listAppType = (
  projects: { data: { applicationCategory?: string } }[],
  category: string | undefined
): AppType => {
  const type = getAppType(category);
  if (type === "other") return type;
  return projects.filter(p => getAppType(p.data.applicationCategory) === type).length > 1 ? type : "other";
};
