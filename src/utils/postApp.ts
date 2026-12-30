import { getCollection, type CollectionEntry } from "astro:content";

type Article = CollectionEntry<"blog"> | CollectionEntry<"blogEn">;

/** Returns a function that gives the app an article is about: the first published one in `relatedProjects`. */
export const getAppForPost = async (lang: "it" | "en") => {
  const projects = await getCollection(lang === "en" ? "projectsEn" : "projects", ({ data }) => !data.draft);
  return (post: Article): { id: string; title: string } | undefined => {
    const project = post.data.relatedProjects
      .map(id => projects.find(candidate => candidate.id === id))
      .find(Boolean);
    return project ? { id: project.id, title: project.data.title } : undefined;
  };
};
