# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

## TODO

- [ ] Redesign: add a D3 effect after the home screen. Parked while the home screen's type and colour are settled. Candidates so far are in `redesign-mockups/art/` (abstract force-driven pieces) and `redesign-mockups/words/` (balls falling into words, including a button-driven version).
- [ ] Redesign: find a new way to show Capabilities (the skills). It's hidden from the first screen for now. The copy is still in `capabilities` in `src/content.js`, and `src/components/SkillsList.vue` is the last version: every skill as small running text in the right-hand column, plus a larger style for showing it in the modal on small screens.
- [ ] Redesign: the content inside the modal. Phase 4 moved the old sections into the modal largely as they were; each item type (project, job, intro, about me, contact) needs its own design. The components are the `*Detail.vue` files in `src/components/`, with shared styles in `src/styles/detail.css`.
- [ ] Add Cloudflare Web Analytics to track views on the live site. It works with the current GitHub Pages hosting through a small script tag, so it doesn't depend on moving to Cloudflare Pages.
