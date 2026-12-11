export interface StudioLinks {
  itch: string | null;
  steam: string | null;
  github: string | null;
  bluesky: string | null;
  discord: string | null;
  email: string | null;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  accent: 'fern' | 'honey' | 'ember';
}

export const TEAM: TeamMember[] = [
  {
    name: 'Brendon Roberto',
    initials: 'BR',
    role: 'Artist & Programmer',
    accent: 'fern',
  },
  {
    name: 'Stephen Cassidy',
    initials: 'SC',
    role: 'Programmer',
    accent: 'honey',
  },
  {
    name: 'Dana Cassidy',
    initials: 'DC',
    role: 'Artist & Programmer',
    accent: 'ember',
  },
];

export const SITE = {
  name: 'Snackpack Games',
  tagline: "Let's Play :)",
  description:
    "Independent game studio by Brendon Roberto, Stephen Cassidy, and Dana Cassidy — home of Rubbley, Fiber, Ansible, and The Cosmic Parade. Let's Play :) right in your browser or on itch.io and Steam.",
  url: 'https://snackpackgames.com',
  links: {
    // Fill these in once your studio pages are live; null renders a clean "Coming Soon" state where appropriate.
    itch: null,
    steam: null,
    github: 'https://github.com/snackpackgames',
    bluesky: null,
    discord: null,
    email: 'hello@snackpackgames.com',
  } satisfies StudioLinks,
} as const;
