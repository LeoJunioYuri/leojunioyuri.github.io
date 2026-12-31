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

/** Same key for both languages of a post, so analytics can add them up. */
export function postKey(entry: CollectionEntry<"blog">): string {
  const { lang, translationOf } = entry.data;
  return slugOf(lang === "en" && translationOf ? translationOf : entry.id);
}

/**
 * What to read after a post: the next older one in its category, wrapping to the
 * newest, so following the links walks the whole category. A post that is alone in
 * its category points to the newest post of the site.
 */
export async function nextPost(entry: CollectionEntry<"blog">) {
  const posts = await getPosts(entry.data.lang);
  const sameCategory = posts.filter(
    (p) => p.data.category === entry.data.category,
  );
  const index = sameCategory.findIndex((p) => p.id === entry.id);
  const next = sameCategory[(index + 1) % sameCategory.length];
  if (next && next.id !== entry.id) return next;
  return posts.find((p) => p.id !== entry.id) ?? null;
}

/** Posts for a locale, newest first, with drafts filtered out in production. */
export async function getPosts(lang: Lang) {
  const posts = await getCollection(
    "blog",
    (p) => p.data.lang === lang && (SHOW_DRAFTS || !p.data.draft),
  );
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
