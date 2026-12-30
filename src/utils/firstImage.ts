const isUnsplash = (url: string) => url.includes("images.unsplash.com");

/**
 * An Unsplash photo at the given width. `auto=format` lets their server send AVIF or WebP, about
 * half the bytes of the JPEG. Other URLs come back unchanged.
 */
export const photoAtWidth = (url: string, width: number): string => {
  if (!isUnsplash(url)) return url;
  const sized = new URL(url.replaceAll("&amp;", "&"));
  sized.searchParams.set("w", String(width));
  sized.searchParams.set("auto", "format");
  return sized.href;
};

/** `srcset` of an Unsplash photo; undefined for other images, which have a single size. */
export const photoSrcset = (url: string, widths: number[]): string | undefined =>
  isUnsplash(url) ? widths.map(width => `${photoAtWidth(url, width)} ${width}w`).join(", ") : undefined;

/**
 * First image of a post body (an <img src> or a markdown image with a remote URL),
 * used as the cover of its card. Unsplash URLs are asked at card size.
 */
export const firstImageFromBody = (body: string | undefined): string | undefined => {
  if (!body) return undefined;
  const match =
    body.match(/<img[^>]*\ssrc=["'](https?:\/\/[^"']+)["']/i) ??
    body.match(/!\[[^\]]*\]\((https?:\/\/[^)\s]+)/);
  const url = match?.[1];
  return url ? photoAtWidth(url, 800) : undefined;
};
