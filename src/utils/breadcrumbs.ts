export type BreadcrumbItem = {
  label: string;
  href: string | null;
};

type BuildBreadcrumbOptions = {
  locale?: string;
  compactNumericPagination?: boolean;
  lang?: "it" | "en";
};

// Section names as the menu shows them, instead of the URL segment
const SECTION_LABELS: Record<"it" | "en", Record<string, string>> = {
  it: { posts: "Articoli", progetti: "App", docs: "Guide", archives: "Archivio", tags: "Tag", search: "Cerca", about: "Chi sono", galleries: "Gallerie", privacy: "Privacy" },
  en: { posts: "Articles", projects: "Apps", docs: "Guides", archives: "Archives", tags: "Tags", search: "Search", about: "About", galleries: "Galleries", privacy: "Privacy" },
};

const isNumericSegment = (value?: string) =>
  typeof value === "string" && /^\d+$/.test(value);

const normalizePathname = (pathname: string) =>
  pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;

const decodeSegment = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const formatPathSegmentLabel = (segment: string, locale?: string) => {
  const readable = decodeSegment(segment)
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!readable) return segment;

  return readable.charAt(0).toLocaleUpperCase(locale) + readable.slice(1);
};

export const getPathSegments = (pathname: string) =>
  normalizePathname(pathname).split("/").filter(Boolean);

const buildDefaultBreadcrumbItems = (
  segments: string[],
  basePath = "",
  locale?: string,
  lang: "it" | "en" = "it"
): BreadcrumbItem[] =>
  segments.map((segment, index) => ({
    label: SECTION_LABELS[lang][segment] ?? formatPathSegmentLabel(segment, locale),
    href:
      index === segments.length - 1
        ? null
        : `${basePath}/${segments.slice(0, index + 1).join("/")}/`,
  }));

const compactPagination = (
  items: BreadcrumbItem[],
  pageSegment: string
): BreadcrumbItem[] => {
  if (items.length === 0) {
    return [{ label: `#${pageSegment}`, href: null }];
  }

  const compacted = [...items];
  const lastIndex = compacted.length - 1;
  const currentLabel = compacted[lastIndex]?.label;

  if (!currentLabel) {
    compacted[lastIndex] = { label: `#${pageSegment}`, href: null };
    return compacted;
  }

  compacted[lastIndex] = {
    label: `${currentLabel} · ${pageSegment}`,
    href: null,
  };

  return compacted;
};

export const buildBreadcrumbItems = (
  pathname: string,
  options: BuildBreadcrumbOptions = {}
): BreadcrumbItem[] => {
  const { locale, compactNumericPagination: shouldCompactPagination = true, lang = "it" } =
    options;

  const rawSegments = getPathSegments(pathname);
  if (rawSegments.length === 0) return [];

  const isEn = rawSegments[0] === "en";
  const segments = isEn ? rawSegments.slice(1) : rawSegments;
  if (segments.length === 0) return [];

  const basePath = isEn ? "/en" : "";

  if (shouldCompactPagination && isNumericSegment(segments.at(-1))) {
    const pageSegment = segments.at(-1) as string;
    const parentSegments = segments.slice(0, -1);
    const parentItems = buildDefaultBreadcrumbItems(parentSegments, basePath, locale, lang);

    return compactPagination(parentItems, pageSegment);
  }

  return buildDefaultBreadcrumbItems(segments, basePath, locale, lang);
};
