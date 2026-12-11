import { firstImageFromBody } from "./firstImage";

type PostLike = { body?: string; data: { ogImage?: unknown; coverImage?: { src: string } } & Record<string, unknown> };

/** The picture shown for an article: its cover, else its preview image, else the first image in the text. */
export const postImage = (post: PostLike): string | undefined => {
  const coverImage = "coverImage" in post.data ? (post.data.coverImage as { src: string } | undefined) : undefined;
  const ogImage = typeof post.data.ogImage === "string" ? post.data.ogImage : undefined;
  return coverImage?.src ?? ogImage ?? firstImageFromBody(post.body);
};
