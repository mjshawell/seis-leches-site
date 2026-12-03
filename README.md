# Seis Leches — website

Agency site for Seis Leches, built with [Astro](https://astro.build) + Tailwind CSS v4 and deployed on Netlify.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Homepage copy (services, team, stats, case studies, process) | `src/data/site.ts` |
| Page sections | `src/components/*.astro` |
| Colors, fonts, buttons (design tokens) | `src/styles/global.css` |
| SEO meta, schema.org markup | `src/layouts/Base.astro` |
| Netlify build + headers | `netlify.toml` |

Anything in `[BRACKETS]` is placeholder content.

## Theming (Seis Leches Brand Kit)

Colors, fonts and shared styles follow the team's **Seis Leches Brand Kit** ("Mission Modern").
Components only reference semantic tokens (`ink` = iron, `paper` = limewash, `accent` =
terracotta, `olive`, `saltillo`, `cobalt`…) defined in the `@theme` block of
`src/styles/global.css`, so a brand change is an edit there.

- **Type:** Fraunces (SOFT 100) for display and metrics, Manrope for body, both self-hosted.
- **Cobalt is results-only:** use the `metric` and `text-link` utilities; never on dark bands.
- **Logo:** `src/lib/logo.ts` holds the approved mark's paths exactly as in the kit (never redraw).
  Use `<Logo variant="primary|reversed|iron|terracotta" wordmark />`. Static files are served at
  `/logo/<variant>.svg`; the favicon is generated from the same paths.
- **Tile band:** `<div class="tile-band">`, at most twice per page.

## Contact form

Uses Netlify Forms (submissions show under Site → Forms in Netlify). Plan: swap to a HubSpot form.

## Search engines (pre-launch)

`src/lib/seo.ts` decides whether a build may be indexed:

| Build | Indexed? |
| --- | --- |
| Production on `seis-leches.netlify.app` (now) | No: every page has `noindex` |
| Deploy previews / branch deploys | No |
| Production on a custom domain | **Yes, automatically** |

Canonical links, `robots.txt` and the sitemap (`/sitemap-index.xml`) use Netlify's `URL`,
which switches to the custom domain when you connect it. No code change is needed at launch.
Override with the Netlify env var `SITE_INDEXING=on` or `off`.

**At launch:** connect the domain in Netlify, wait for the next deploy, then submit
`https://<domain>/sitemap-index.xml` in Google Search Console.

## Design tools: Google Stitch (MCP)

`.mcp.json` connects Claude Code to Google's official Stitch MCP server
(`https://stitch.googleapis.com/mcp`) for generating and editing UI screens.

- The API key is **never** stored in this repo. It's read from the `STITCH_API_KEY` environment variable.
- **Cloud sessions:** Claude Code → Environment ⚙️ → add `STITCH_API_KEY`, then start a new session with this repo.
- **Local:** `export STITCH_API_KEY=...` in your shell profile, then run `claude` from the repo folder.
- Claude Code asks once to approve project MCP servers; approve `stitch`.
- If a key is ever exposed, rotate it in Stitch settings and update the env var.
