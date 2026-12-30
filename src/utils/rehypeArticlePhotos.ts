import { photoAtWidth, photoSrcset } from "./firstImage";

type HastNode = { type: string; value?: string; children?: HastNode[] };

const escapeAttribute = (value: string) => value.replaceAll("&", "&amp;");

// The photos of the articles are <img> tags written as HTML inside the Markdown, which rehype
// plugins see as raw text. They get a modern format and one file per screen width.
// The first photo is not lazy: on phones it is the largest thing in the first screen.
export default function rehypeArticlePhotos() {
  return (tree: HastNode) => {
    let first = true;
    const visit = (node: HastNode) => {
      if (node.type === "raw" && node.value) {
        node.value = node.value.replace(/<img\b[^>]*>/gi, tag => {
          const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
          const srcset = src && photoSrcset(src, [480, 800, 1200, 1600]);
          if (!src || !srcset || /\ssrcset=/i.test(tag)) return tag;
          const loading = first ? "" : ' loading="lazy"';
          first = false;
          return tag.replace(
            /\ssrc="[^"]+"/,
            () =>
              ` src="${escapeAttribute(photoAtWidth(src, 1200))}" srcset="${escapeAttribute(srcset)}"` +
              ` sizes="(min-width: 1024px) 800px, 100vw" decoding="async"${loading}`
          );
        });
      }
      node.children?.forEach(visit);
    };
    visit(tree);
  };
}
