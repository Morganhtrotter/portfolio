# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Morgan Trotter's personal portfolio site — a single-page Vue 3 app built with Vite, deployed to GitHub Pages at morgantrotter.com.

## Commands

```
npm run dev           # start Vite dev server
npm run build          # production build to dist/
npm run preview        # preview the production build
npm run lint            # eslint .
npm run lint:fix        # eslint . --fix
npm run format          # prettier --write .
npm run check-format    # prettier --check .
```

There is no test suite/framework configured in this repo.

A Husky pre-commit hook runs `npx lint-staged`, which runs Prettier on staged `*.{js,ts,vue,css,scss,json,md}` and ESLint `--fix` on staged `*.{js,ts,vue}`. `eslint-config-prettier` turns off ESLint's formatting rules so the two don't fight.

## Architecture

- **One screen, no scrolling.** `html` and `body` are `overflow: clip`. `src/App.vue` renders `Home` (the first screen) and `SectionScreen` (a full-screen dialog). There is no router and there are no page anchors.
- **Content:** every piece of copy, link, project and photo lives in `src/content.js`. Components only lay it out, so a content change is a one-file change. `site` is the header strip, `home` is the sentence, `sections` is the four sections (`exp`, `data`, `design`, `about`) and their items, and `photos` lists the photos with their credits.
- **Home screen** (`Home.vue`): a header strip (name, role, city, and Email / GitHub / Résumé) over one sentence (`h1`, Newsreader) on a darkened greyscale photo. The sentence's underlined words are buttons, one per section: hovering or focusing one fades in that section's colour photo and swaps the credit line at the bottom; clicking opens the section. The colour photos are only added once the page is idle, so they don't compete with the resting photo.
- **Section screens** (`SectionScreen.vue`): a `<dialog>` opened with `showModal()`, which wipes up from the bottom. Photos on the left, every item on the right in a scrolling column. Hovering or focusing an item highlights it in the section's colour pair (`dark`/`light` in `content.js`, set as `--d`/`--l`) and shows its photo, plus its screenshot when it has one. Esc or Close goes back and returns focus to the word that opened it. `SectionItem.vue` renders one item from whichever fields it has: `title`, `sub`, `kicker`, `head`, `body`, `more`, `facts`, `skills`, `tags`, `links`, `shot`. On phones the photo is a 34dvh band above the list.
- **Photos:** from Unsplash (Unsplash License), in `src/assets/photos/` as WebP at 960 and 1800px wide (`<key>-960.webp`, `<key>-1800.webp`), served with `srcset`. The resting photo (`panel`) is greyscale; the rest are colour. Project screenshots are in `src/assets/` (WebP, at most 2400px wide). To add a photo, convert it with `cwebp -q 62 -resize 1800 0` (and `-q 72 -resize 960 0`) and add it to `photos` in `content.js`.
- **Styling:** plain CSS. Tokens are in `src/styles/tokens.css` (`--ink`, `--paper`, `--muted`, `--muted-on-ink`, `--font-sans`, `--font-serif`, `--pad`, `--bar`, `--ease`); reuse them rather than hardcoding colours or fonts. Everything else is `<style scoped>` per component. The phone breakpoint is `max-width: 47.99rem`. `prefers-reduced-motion` turns off every transition and animation.
- **Fonts:** self-hosted via `@fontsource` (Latin subset): Archivo (variable weight) for the text and Newsreader 300 for the sentence. They're imported in `src/main.js`; a small plugin in `vite.config.js` preloads both faces and the resting photo.
- **Static files** in `public/` are served as-is: `resume.pdf`, `favicon.svg` (a Newsreader 500 "M" with an underline, white on `--ink`, as outlines so it needs no font; `favicon.png` is a 48px fallback), `apple-touch-icon.png`, `CNAME`.
- **Mockups:** `redesign-mockups/` holds local design playgrounds. It's git-ignored and ESLint-ignored, and not part of the site. The design this site follows is option 5, Sentence, in the "Photo Portfolio Mockups" artifact.

## Performance budget

First load (before the section photos and screenshots, which load on idle or when a section opens): JS ≤ 35KB gzipped, CSS ≤ 5KB gzipped. Currently 30KB JS, 2.3KB CSS, 58KB of fonts (Archivo 35KB, Newsreader 23KB), 1KB of HTML, and the resting photo: 36KB at 960px or 95KB at 1800px (large or high-density screens). That's about 127KB on a phone and 186KB on a retina laptop. The old 100KB total no longer fits now that the first screen is a photo. Nothing on the first screen animates in, so it has a measurable LCP (the photo, which is preloaded).

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`: `npm ci`, lint, build with Node 20.19.0, then publish `dist/` to the `gh-pages` branch via `peaceiris/actions-gh-pages`, keeping the custom domain (`public/CNAME`).

A Cloudflare Worker (Workers Builds, project `portfolio`) is connected to the repo for previews only: pushes to other branches build and run `npx wrangler preview`, giving `https://<branch>-portfolio.morganhtrotter.workers.dev` (marked `noindex`). `wrangler.jsonc` names the Worker and serves `dist/` as static assets; `.node-version` sets its Node version (keep it in step with the workflow). It has no custom domain, and the production workers.dev URL is disabled.

Cloudflare Web Analytics is an inline script in `index.html` that loads the beacon only when the hostname is morgantrotter.com, so local runs and previews aren't counted. The token in it is public by design.
