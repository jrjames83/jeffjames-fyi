# jeffjames.fyi

Astro static site, deployed to Cloudflare Pages on every push to `main`.

## Writing

- Posts: add `src/content/posts/<slug>.md` (or `.mdx`) with frontmatter:
  ```yaml
  ---
  title: Post title
  description: One-line summary (used in RSS and link previews)
  date: 2026-12-06
  draft: false   # optional; true hides the post
  ---
  ```
  The post is served at `/posts/<slug>/`. To list a standalone page instead,
  add `href: /labs/<name>/` and leave the body empty; the listing and RSS link
  straight to that page.
- Standalone HTML (exported Claude artifacts, interactive charts): put the file at
  `public/labs/<name>/index.html`. It is served unchanged at `/labs/<name>/`.
  Link to it from a post, or embed it in an `.mdx` post with
  `<iframe class="embed" src="/labs/<name>/" height="600"></iframe>`.
- Images: `public/images/...`, referenced as `/images/...`.

## Local

```
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

Cloudflare Pages project `jeffjames-fyi`, connected to this repo.
Build command `npm run build`, output directory `dist`.
