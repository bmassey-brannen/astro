import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

// Keep the approved sequence for builds published on the same day.
const launchOrder: string[] = [
  "stc-os-arch-hyprland",
  "shadowfax-dual-m40-part-1",
  "deslopping-our-tvs",
  "surface-forge-touchscreen-console",
  "1995-jeep-yj-3d-breadboard",
  "grandma-mode-macos",
  "local-4090-forge"
];

export async function getPosts() {
  return (await getCollection('blog')).sort((a, b) =>
    b.data.pubDate.getTime() - a.data.pubDate.getTime() ||
    launchOrder.indexOf(a.slug) - launchOrder.indexOf(b.slug)
  );
}

const legacyTopics: Record<string, string> = {
  "local-30b-vs-frontier-cloud": "AI & Code",
  "second-phone": "Life",
  "how-i-think-about-leaps-and-diagonal-calls": "Markets",
  "two-years-away": "AI & Code",
  "a-new-age": "AI & Code",
  "announcement": "AI & Code",
  "zip-extract": "Life",
  "100dayjouney": "Running",
  "10gasapplications": "AI & Code",
  "gsve": "Life"
};

const month = new Intl.DateTimeFormat('en-US', {
  month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function postLabel(post: Post) {
  return {
    topic: post.data.topic ?? legacyTopics[post.slug] ?? 'Life',
    date: month.format(post.data.pubDate),
  };
}
