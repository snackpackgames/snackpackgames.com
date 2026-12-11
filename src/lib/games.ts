import type { CollectionEntry } from 'astro:content';

export type GameEntry = CollectionEntry<'games'>;
export type GameAccent = GameEntry['data']['accent'];
export type GameStatus = GameEntry['data']['status'];

export const ACCENT_STYLES: Record<
  GameAccent,
  {
    borderHover: string;
    button: string;
    tag: string;
    text: string;
    hex: string;
    bgSoft: string;
  }
> = {
  orange: {
    borderHover: 'hover:border-[#f5b841]',
    button: 'bg-[#52d681] text-[#091911] hover:bg-[#6de096]',
    tag: 'border-[#f5b841]/45 bg-[#f5b841]/12 text-[#f9d88b]',
    text: 'text-[#f5b841]',
    hex: '#f5b841',
    bgSoft: 'from-[#f5b841]/22 via-[#f27c5c]/10 to-[#0c1713]',
  },
  lime: {
    borderHover: 'hover:border-[#52d681]',
    button: 'bg-[#52d681] text-[#091911] hover:bg-[#6de096]',
    tag: 'border-[#52d681]/45 bg-[#52d681]/12 text-[#a7f0be]',
    text: 'text-[#52d681]',
    hex: '#52d681',
    bgSoft: 'from-[#52d681]/24 via-[#56c2d6]/10 to-[#0c1713]',
  },
  pink: {
    borderHover: 'hover:border-[#e879a9]',
    button: 'bg-[#e879a9] text-[#091911] hover:bg-[#f093bb]',
    tag: 'border-[#e879a9]/45 bg-[#e879a9]/12 text-[#f7b8d4]',
    text: 'text-[#e879a9]',
    hex: '#e879a9',
    bgSoft: 'from-[#e879a9]/22 via-[#56c2d6]/10 to-[#0c1713]',
  },
  cyan: {
    borderHover: 'hover:border-[#56c2d6]',
    button: 'bg-[#56c2d6] text-[#091911] hover:bg-[#74d0e0]',
    tag: 'border-[#56c2d6]/45 bg-[#56c2d6]/12 text-[#a9e4ef]',
    text: 'text-[#56c2d6]',
    hex: '#56c2d6',
    bgSoft: 'from-[#56c2d6]/24 via-[#52d681]/10 to-[#0c1713]',
  },
  violet: {
    borderHover: 'hover:border-[#a78bfa]',
    button: 'bg-[#a78bfa] text-[#091911] hover:bg-[#bba5fb]',
    tag: 'border-[#a78bfa]/45 bg-[#a78bfa]/12 text-[#d4c6fd]',
    text: 'text-[#a78bfa]',
    hex: '#a78bfa',
    bgSoft: 'from-[#a78bfa]/24 via-[#e879a9]/10 to-[#0c1713]',
  },
};

export type GalleryItem = GameEntry['data']['gallery'][number];

/** Thumbnail image for a gallery item (videos use their poster frame). */
export function galleryThumb(item: GalleryItem): string | null {
  if (item.kind === 'video') return item.poster ?? null;
  return item.src;
}

/**
 * Up to `limit` gallery items for the homepage card strip: items flagged
 * `card: true` first, then screenshots/clips, then other art. Logos and the
 * cover image itself are skipped.
 */
export function cardShots(game: GameEntry, limit = 3): GalleryItem[] {
  const usable = game.data.gallery.filter(
    (item) => item.kind !== 'logo' && item.src !== game.data.coverImage && galleryThumb(item)
  );
  const rank = (item: GalleryItem) =>
    item.card ? 0 : item.kind === 'screenshot' || item.kind === 'video' ? 1 : 2;
  return [...usable].sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

export const STATUS_META: Record<
  GameStatus,
  {
    label: string;
    dot: string;
    badge: string;
  }
> = {
  'playable-demo': {
    label: 'Playable Demo',
    dot: 'bg-[#52d681]',
    badge: 'border-[#52d681]/50 bg-[#0c1713]/90 text-[#a7f0be]',
  },
  released: {
    label: 'Released',
    dot: 'bg-[#56c2d6]',
    badge: 'border-[#56c2d6]/50 bg-[#0c1713]/90 text-[#a9e4ef]',
  },
  'in-development': {
    label: 'In Development',
    dot: 'bg-[#f5b841]',
    badge: 'border-[#f5b841]/50 bg-[#0c1713]/90 text-[#f9d88b]',
  },
  prototype: {
    label: 'Prototype',
    dot: 'bg-[#f27c5c]',
    badge: 'border-[#f27c5c]/50 bg-[#0c1713]/90 text-[#fab49f]',
  },
};

export function sortGames(games: GameEntry[]): GameEntry[] {
  return [...games].sort((a, b) => {
    if (a.data.order !== b.data.order) return a.data.order - b.data.order;
    return a.data.title.localeCompare(b.data.title);
  });
}

export function shouldUsePlayerPage(game: GameEntry): boolean {
  const demo = game.data.demo;
  if (!demo) return false;
  return demo.mode === 'self-hosted' || demo.embedExternal;
}

export function getDemoHref(game: GameEntry): string | null {
  const demo = game.data.demo;
  if (!demo) return null;
  if (shouldUsePlayerPage(game)) {
    return `/play/${game.id}`;
  }
  return demo.url;
}
