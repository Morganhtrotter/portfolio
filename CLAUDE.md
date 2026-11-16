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

- **One screen, no scrolling.** `html` and `body` are `overflow: clip`. `src/App.vue` renders `Home` (the whole visible site) and `ItemModal`. There is no router and there are no page anchors.
- **Content:** every piece of copy, link and project lives in `src/content.js`. Components only lay it out, so a content change is a one-file change. Project screenshots are imported there from `src/assets/` (WebP, at most 2400px wide).
- **Structure:** `src/sections.js` turns the content into the menu: each section (`work`, `archive`, `about`, `contact`) and its items. An item either opens a detail component in the modal (`component` + `props`) or is a plain link (`href`, the résumé). Williams Sonoma is listed under Work via `inWork: true` on its `about.experience` entry.
- **Home screen** (`Home.vue`): the title (`h1`, first in the DOM for screen readers) and `SiteMenu` share one grid cell. `SiteMenu.vue` is a five-column grid — Work and Archive on the left, About (top) and Contact (bottom) in the last column — with 0.5px rules: vertical ones 12px left of Work and of the last column, horizontal ones 12px above the headers and 12px below Contact. `MenuSection.vue` renders one section as numbered items. On phones the menu is two columns and the title sits below it.
- **Modal** (`ItemModal.vue`): a `<dialog>` opened with `showModal()`, a centred card with a fade. Esc, Close or a click outside closes it (after the closing fade) and returns focus to the item clicked; ← → step through the section. Detail components are `*Detail.vue`; `IntroDetail` emits `go` to open another section's first item. Type inside the modal is sized in container units (`cqi`/`cqb`) on `.body`, so it scales with the card.
- **Styling:** plain CSS. Tokens are in `src/styles/tokens.css` (`--paper`, `--ink`, `--accent`, `--accent-ink`, `--font-display`, `--font-body`, `--text-title`, `--gutter`); reuse them rather than hardcoding colours or fonts. There is one theme (near-black on orange-red, 4.82:1) and no dark mode. Shared modal-content classes (`.label`, `.big`, `.stack`, `.two`, `.tags`, `.links`, `.btn`) are global, in `src/styles/detail.css`; everything else is `<style scoped>` per component. The phone breakpoint is `max-width: 47.99rem`; short screens (a phone on its side) use `max-height: 30rem`.
- **Fonts:** self-hosted via `@fontsource` (Latin subset): Big Shoulders Display 900 for the title and headings, Nanum Gothic 400/700/800 for text. They're imported in `src/main.js`; a small plugin in `vite.config.js` preloads the first screen's three faces.
- **Hidden for now:** Capabilities (`capabilities` in `content.js`, last design in `SkillsList.vue`) is not shown; see the README TODO.
- **Static files** in `public/` are served as-is: `resume.pdf`, `favicon.svg` (with a `favicon.png` fallback), `apple-touch-icon.png`, `CNAME`.
- **Mockups:** `redesign-mockups/` holds local design playgrounds. It's git-ignored and ESLint-ignored, and not part of the site.

## Performance budget

First load (before the screenshots, which are fetched once the page is idle): JS ≤ 35KB gzipped, CSS ≤ 5KB gzipped, everything ≤ 100KB. Currently about 84KB: 30KB JS, 3KB CSS, 50KB of fonts (the three preloaded faces) and 1KB of HTML. The 400 face only loads with the first modal, because `.home` sets weight 700 as its base. Nothing on the first screen animates in, so it has a measurable LCP.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`: `npm ci`, lint, build with Node 20.19.0, then publish `dist/` to the `gh-pages` branch via `peaceiris/actions-gh-pages`, keeping the custom domain (`public/CNAME`).

A Cloudflare Worker (Workers Builds, project `portfolio`) is connected to the repo for previews only: pushes to other branches build and run `npx wrangler preview`, giving `https://<branch>-portfolio.morganhtrotter.workers.dev` (marked `noindex`). `wrangler.jsonc` names the Worker and serves `dist/` as static assets; `.node-version` sets its Node version (keep it in step with the workflow). It has no custom domain, and the production workers.dev URL is disabled.

Cloudflare Web Analytics is an inline script in `index.html` that loads the beacon only when the hostname is morgantrotter.com, so local runs and previews aren't counted. The token in it is public by design.
