# morgantrotter.com

Morgan Trotter's portfolio: a single screen that never scrolls. A menu lists every piece of work and every part of the story, and each item opens in a modal. It's built with Vue 3 and Vite, and deploys to GitHub Pages.

## Working on it

```
npm install
npm run dev        # local dev server
npm run build      # production build to dist/
npm run preview    # serve the production build
npm run lint
npm run format
```

- **Copy and projects:** all the copy, links and projects are in `src/content.js`, so most edits only touch that file.
- **Menu structure:** which items appear in which menu section is set in `src/sections.js`.
- **Architecture:** see `CLAUDE.md` for how the pieces fit together, the design tokens and the performance budget.
- **Deploying:** pushing to `main` deploys.

## TODO

- [ ] Redesign: add a D3 effect to the home screen, for example behind the title or as the transition into the modal. Candidates so far are in `redesign-mockups/art/` (abstract force-driven pieces) and `redesign-mockups/words/` (balls falling into words, including a button-driven version). That folder is local only and git-ignored.
- [ ] Redesign: find a new way to show Capabilities (the skills). It's hidden from the first screen for now. The copy is still in `capabilities` in `src/content.js`, and `src/components/SkillsList.vue` is the last version: every skill as small running text in the right-hand column, plus a larger style for showing it in the modal on small screens.
- [ ] Redesign: the content inside the modal. Phase 4 moved the old sections into the modal largely as they were; each item type (project, job, intro, about me, contact) needs its own design. The components are the `*Detail.vue` files in `src/components/`, with shared styles in `src/styles/detail.css`.
- [x] Add Cloudflare Web Analytics to track views on the live site. It's a small script in `index.html` that only runs on morgantrotter.com, so it works with GitHub Pages hosting and no DNS proxying. Views show in the Cloudflare dashboard under Web Analytics.

## Previews

A Cloudflare Worker (Workers Builds, project `portfolio`) is connected to this repo. Every push to a branch other than `main` gets a preview at `https://<branch>-portfolio.morganhtrotter.workers.dev`, for example https://redesigntwo-portfolio.morganhtrotter.workers.dev. Previews are marked `noindex`. The build's status and log are on the commit in GitHub. `main` still deploys the live site through GitHub Pages. Cloudflare reads the Node version from `.node-version` and the Worker settings from `wrangler.jsonc`.
