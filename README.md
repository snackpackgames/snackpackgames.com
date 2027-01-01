# snackpackgames.com

Official website for **Snackpack Games** — showcasing *Rubbley*, *Fiber*, *Ansible*, *The Cosmic Parade*, and future titles, with built-in support for browser-playable demos, itch.io, and Steam links.

Built with **Astro** + **Tailwind CSS** and configured for static hosting on **Cloudflare Pages**.

## Local Development

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — generates the static production site in `dist/`
- `npm run preview` — previews the production build locally
- `npm run check` — runs Astro + TypeScript diagnostics

## Managing Games & Links

### 1. Studio-wide links (itch.io, Steam, socials)
Edit `src/data/site.ts` and fill in `SITE.links.itch`, `SITE.links.steam`, etc. Once set, studio buttons automatically switch from **"Coming Soon"** to live links across the header, about section, and footer.

### 2. Editing or adding games
Each game is a typed Markdown file in `src/content/games/`:

- `src/content/games/rubbley.md`
- `src/content/games/fiber.md`
- `src/content/games/ansible.md`
- `src/content/games/cosmicparade.md`

To add a new game, create `src/content/games/<slug>.md` using the schema in `src/content.config.ts`. Adding `links.itch` or `links.steam` in frontmatter immediately enables store buttons on the home page, game page, and demo player.

### 3. Adding a browser-playable demo

Both **self-hosted** and **external** demos are supported:

- **Self-hosted demo (embedded at `/play/<slug>`):**
  1. Export your web build into `public/demos/<slug>/` (with an `index.html` entry point).
  2. In `src/content/games/<slug>.md`, set:
     ```yaml
     demo:
       mode: self-hosted
       url: /demos/<slug>/index.html
       aspectRatio: "16/9"
     ```
  > **Cloudflare Pages file size note:** Cloudflare Pages enforces a **25 MiB per-file limit**. For lightweight HTML5/JS/WASM builds, `public/demos/<slug>/` works great. For larger engine exports (`.wasm` / `.pck` files over 25 MiB), host the build on **Cloudflare R2** (e.g. `https://demos.snackpackgames.com/<slug>/`) or itch.io and use `mode: external` below.

- **External demo (itch.io, R2 subdomain, separate repo):**
  ```yaml
  demo:
    mode: external
    url: https://demos.snackpackgames.com/fiber/
    # Optional: set embedExternal: true if the target allows framing inside /play/<slug>
    embedExternal: false
  ```

- **Threaded WASM / Godot 4 / `SharedArrayBuffer`:**
  `public/_headers` already configures COOP/COEP headers for `/demos/*`, with a commented block for `/play/*` if an embedded build needs top-level cross-origin isolation.

### 4. Custom cover art
Drop game artwork into `public/images/games/<slug>.webp` (or `.png`) and set `coverImage: /images/games/<slug>.webp` in the game's frontmatter. Until provided, bespoke placeholder artwork is rendered automatically.

### 4. Writing blog posts
Each post is a Markdown file in `src/content/blog/`, and the file name becomes its URL (`/blog/<slug>/`). The frontmatter schema is in `src/content.config.ts`.

- `date` is the day the work merged, so posts line up with the PRs they cover.
- `game` picks the tag, the accent color and the game page the post shows up on.
- `originalUrl` marks a post that first ran on brendonroberto.com and points search engines there. Add `revised: true` once the version here differs from the original.
- Post images and videos go in `public/images/blog/<slug>/`.

## Deploying to Cloudflare Pages

1. Connect this repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. Use these build settings:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. Attach your custom domain (`snackpackgames.com`). Cloudflare Pages will automatically apply `public/_headers` on deploy.
