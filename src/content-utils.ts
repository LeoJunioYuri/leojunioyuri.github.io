import { getCollection, type CollectionEntry } from "astro:content";
import type { Lang } from "@/consts";
import { localizedPath } from "@/i18n/utils";

/** Drafts are visible in `astro dev` but hidden from the production build. */
export const SHOW_DRAFTS = import.meta.env.DEV;

/** Strip the language prefix from a post id -> the public slug. */
export function slugOf(id: string): string {
  return id.replace(/^(pt|en)\//, "");
}

/** Path of a post's translation, or null when it has none that is published. */
export async function translationPath(entry: CollectionEntry<"blog">) {
  const target = (await getCollection("blog")).find(
    (p) => p.id === entry.data.translationOf,
  );
  if (!target || (target.data.draft && !SHOW_DRAFTS)) return null;
  return localizedPath(target.data.lang, `writing/${slugOf(target.id)}`);
}

/** Posts for a locale, newest first, with drafts filtered out in production. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    "blog",
    (p) => p.data.lang === lang && (SHOW_DRAFTS || !p.data.draft),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
