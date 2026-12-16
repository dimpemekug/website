import { getCollection, type CollectionEntry } from "astro:content";
import type { PaginateFunction } from "astro";
import getSortedPosts from "./getSortedPosts";
import { SITE } from "@/config";
import { TOPICS, topicOf, type Topic } from "./postTopic";

type Lang = "it" | "en";
type Article = CollectionEntry<"blog"> | CollectionEntry<"blogEn">;

/** Published articles of each topic, newest first; topics without articles are left out. */
export async function postsByTopic(lang: Lang) {
  const posts = (await getCollection(lang === "en" ? "blogEn" : "blog", ({ data }) => !data.draft)) as Article[];
  const sorted = getSortedPosts(posts) as Article[];
  return TOPICS.map(topic => ({
    topic,
    posts: sorted.filter(post => topicOf(post.data.tags) === topic),
  }))
    .filter(group => group.posts.length > 0)
    // Largest categories first; ties keep the TOPICS order (sort is stable)
    .sort((a, b) => b.posts.length - a.posts.length);
}

/** getStaticPaths of /categorie/[topic]/[...page] and /en/categories/[topic]/[...page]. */
export async function categoryStaticPaths(lang: Lang, paginate: PaginateFunction) {
  const groups = await postsByTopic(lang);
  return groups.flatMap(({ topic, posts }) =>
    paginate(posts, {
      params: { topic: topic.slug[lang] },
      props: { topic, total: posts.length },
      pageSize: SITE.postPerPage,
    })
  );
}

export type CategoryProps = { topic: Topic; total: number };
