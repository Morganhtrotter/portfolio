<template>
    <main class="home">
        <!-- The title comes first for screen readers; on screen it sits under the menu -->
        <h1>
            <span v-for="(part, p) in home.title" :key="p" class="part">
                <template v-for="line in part" :key="line">
                    <span class="line">{{ line }}</span
                    >{{ ' ' }}
                </template>
            </span>
        </h1>
        <SiteMenu @open="(...args) => emit('open', ...args)" />
        <p class="side">{{ home.side }}</p>
    </main>
</template>

<script setup>
import SiteMenu from './SiteMenu.vue'
import { home } from '../content'

const emit = defineEmits(['open'])
</script>

<style scoped>
/* The whole site. The menu fills the screen, so its last column and rule run top to bottom;
   the title shares the same space, at the bottom left. */
.home {
    position: relative;
    height: 100svh;
    display: grid;
    grid-template: minmax(0, 1fr) / minmax(0, 1fr);
    padding: var(--gutter);
    /* Its own colours, so a copy of it (the cube transition makes many) looks the same anywhere */
    background: var(--paper);
    color: var(--ink);
    /* All text here is bold; without this, whitespace alone makes the browser fetch the 400 face */
    font-weight: 700;
}

.home > * {
    grid-area: 1 / 1;
}

/* Sized by width, but capped by height so the menu and all five lines fit on a short, wide screen. */
h1 {
    align-self: end;
    justify-self: start;
    margin-left: -0.04em;
    font: 900 min(var(--text-title), 12.5svh) / 0.9 var(--font-display);
    text-transform: uppercase;
    text-wrap: nowrap;
}

.part,
.line {
    display: block;
}

.side {
    position: absolute;
    right: var(--gutter);
    bottom: var(--gutter);
    writing-mode: vertical-rl;
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

/* Phones: the title grows until its longest line nearly fills the width, leaving room for the side line. */
/* Below the menu instead of beside the last column, which is too wide a share of a phone. */
@media (max-width: 47.99rem) {
    .home {
        grid-template-rows: minmax(0, 1fr) auto;
        row-gap: 1.5rem;
    }

    .home > h1 {
        grid-row: 2;
        font-size: min(12vw, 9svh);
    }
}

@media (max-height: 30rem) {
    h1 {
        font-size: min(var(--text-title), 8.5svh);
    }
}
</style>
