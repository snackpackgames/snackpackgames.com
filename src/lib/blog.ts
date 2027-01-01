import { getCollection, type CollectionEntry } from 'astro:content';

export type PostEntry = CollectionEntry<'blog'>;

/** All posts, newest first. Posts from the same day sort by title. */
export async function getPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('blog');
  return posts.sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.data.title.localeCompare(b.data.title)
  );
}

// Post dates are calendar days, so format them in UTC to avoid slipping a day.
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export const isoDay = (date: Date): string => date.toISOString().slice(0, 10);

export const postHref = (post: PostEntry): string => `/blog/${post.id}/`;
