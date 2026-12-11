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
  if (!url) return undefined;
  return url.includes("images.unsplash.com") ? url.replace(/([?&])w=\d+/, "$1w=800") : url;
};
