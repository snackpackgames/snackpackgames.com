import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    summary: z.string(),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    status: z.enum(['playable-demo', 'released', 'in-development', 'prototype']),
    releaseWindow: z.string().optional(),
    genres: z.array(z.string()).default([]),
    platforms: z.array(z.string()).default(['Web']),
    accent: z.enum(['orange', 'lime', 'pink', 'cyan', 'violet']).default('orange'),
    /**
     * Optional path to a custom cover image placed in /public/images/games/...
     * When omitted, the site renders a bespoke themed artwork card automatically.
     */
    coverImage: z.string().optional(),
    /**
     * Optional title logo image (e.g. /images/games/<slug>/logo.jpg).
     * Set logoBlendScreen: true if the logo is a glowing graphic on a pure black background.
     */
    logoImage: z.string().optional(),
    logoBlendScreen: z.boolean().default(false),
    /**
     * Optional concept art, screenshots, and key art shown in the game's gallery.
     */
    gallery: z
      .array(
        z.object({
          src: z.string(),
          title: z.string(),
          caption: z.string().optional(),
          kind: z.enum(['concept', 'key-art', 'screenshot', 'logo', 'sprite', 'video']).default('concept'),
          fit: z.enum(['cover', 'contain']).default('cover'),
          pixelated: z.boolean().default(false),
          /** Poster frame shown before a video plays (and as its homepage thumbnail). */
          poster: z.string().optional(),
          /** Feature this item in the screenshot strip on the homepage game card. */
          card: z.boolean().default(false),
        })
      )
      .default([]),
    /**
     * Configure a browser-playable demo:
     * - mode: 'self-hosted' -> embedded inside /play/<slug> (e.g. /demos/<slug>/index.html)
     * - mode: 'external'    -> links out directly (e.g. itch.io or R2 subdomain), with optional embed
     */
    demo: z
      .object({
        mode: z.enum(['self-hosted', 'external']),
        url: z.string(),
        label: z.string().default('Play Browser Demo'),
        aspectRatio: z.enum(['16/9', '16/10', '4/3', '1/1']).default('16/9'),
        embedExternal: z.boolean().default(false),
        controls: z
          .array(
            z.object({
              keys: z.string(),
              action: z.string(),
            })
          )
          .default([]),
        note: z.string().optional(),
      })
      .optional(),
    links: z
      .object({
        itch: z.url().optional(),
        steam: z.url().optional(),
        trailer: z.url().optional(),
        presskit: z.url().optional(),
      })
      .default({}),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Dated to when the work merged, not when the post was written up. */
    date: z.coerce.date(),
    game: z.enum(['rubbley', 'fiber', 'ansible', 'cosmicparade']),
    topic: z.enum(['feature', 'behind-the-scenes']).default('feature'),
    author: z.string().default('Snackpack Games'),
    /** Set when the post first ran elsewhere (e.g. brendonroberto.com). */
    originalUrl: z.url().optional(),
    /** The version here differs from the original, so it is its own canonical page. */
    revised: z.boolean().default(false),
    /** Thumbnail and social image; falls back to the game's cover. */
    cover: z.string().optional(),
  }),
});

export const collections = { games, blog };
