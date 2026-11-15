<template>
    <main class="home">
        <SiteMenu @open="(...args) => emit('open', ...args)" />
        <h1>
            <span v-for="(part, p) in home.title" :key="p" class="part">
                <template v-for="line in part" :key="line">
                    <span class="line" :style="{ '--i': lineIndex(p, line) }"
                        ><span class="in">{{ line }}</span></span
                    >{{ ' ' }}
                </template>
            </span>
        </h1>
        <p class="side">{{ home.side }}</p>
    </main>
</template>

<script setup>
import SiteMenu from './SiteMenu.vue'
import { home } from '../content'

const emit = defineEmits(['open'])

// Lines are numbered across all three parts so the entrance runs top to bottom.
const lines = home.title.flatMap((part, p) => part.map((line) => `${p}:${line}`))
const lineIndex = (p, line) => lines.indexOf(`${p}:${line}`)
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

.in {
    display: inline-block;
}

.side {
    position: absolute;
    right: var(--gutter);
    bottom: var(--gutter);
    writing-mode: vertical-rl;
    font-size: 0.8rem;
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

/* Stretch entrance: each line grows upward from flat, top line first; the side line follows. */
@media (prefers-reduced-motion: no-preference) {
    .in {
        transform-origin: 0 100%;
        animation: stretch 0.7s cubic-bezier(0.2, 0.9, 0.2, 1) calc(var(--i) * 80ms) both;
    }

    .side {
        animation: fade 0.6s 0.7s both;
    }
}

@keyframes stretch {
    from {
        transform: scaleY(0);
    }
}

@keyframes fade {
    from {
        opacity: 0;
    }
}
</style>
