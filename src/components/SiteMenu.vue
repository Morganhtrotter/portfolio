<template>
    <nav class="menu" aria-label="Site">
        <span
            v-for="col in ['work', 'aside']"
            :key="col"
            class="vline"
            :class="`v-${col}`"
            aria-hidden="true"
        />
        <span class="hline h-top" aria-hidden="true" />
        <span class="hline h-bottom" aria-hidden="true" />
        <MenuSection
            v-for="id in ['work', 'archive', 'about', 'contact']"
            :key="id"
            :class="id"
            :section="byId[id]"
            @open="(i, el) => emit('open', sections.indexOf(byId[id]), i, el)"
        />
    </nav>
</template>

<script setup>
import MenuSection from './MenuSection.vue'
import { sections, byId } from '../sections'

const emit = defineEmits(['open'])
</script>

<style scoped>
/* Five columns: Work and Archive on the left, About and Contact sharing the last one, at its
   top and bottom. A rule runs the full height of the page 12px left of Work and of the last
   column, and two run the full width: 12px above the headers and 12px below Contact. */
.menu {
    height: 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    grid-template-rows: auto minmax(0, 1fr);
    column-gap: clamp(1.5rem, 4vw, 4rem);
}

.work {
    grid-area: 1 / 1;
}

.archive {
    grid-area: 1 / 2;
}

.about {
    grid-area: 1 / 5;
}

.contact {
    grid-area: 2 / 5;
    align-self: end;
}

.about,
.contact {
    padding-right: 1.75rem; /* room for the rotated side line */
}

.vline {
    grid-row: 1 / -1;
    justify-self: start;
    margin: calc(-1 * var(--gutter)) 0 calc(-1 * var(--gutter)) -12px;
    border-left: 1.5px solid var(--ink);
}

.v-work {
    grid-column: 1;
}

.v-aside {
    grid-column: 5;
}

.hline {
    grid-column: 1 / -1;
    margin: 0 calc(-1 * var(--gutter));
    border-top: 1.5px solid var(--ink);
}

/* 12px above the headers */
.h-top {
    grid-row: 1;
    align-self: start;
    margin-top: -12px;
}

/* 12px below the end of Contact, in the last row */
.h-bottom {
    grid-row: -2 / -1;
    align-self: end;
    margin-bottom: -12px;
}

/* Phones: Work over Archive on the left, About and Contact on the right. Contact ends above
   the title, so the vertical rules stop at the rule under it. */
@media (max-width: 47.99rem) {
    .menu {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-rows: auto auto minmax(0, 1fr);
        column-gap: 1.5rem;
    }

    .work {
        padding-bottom: 1rem;
    }

    .archive {
        grid-area: 2 / 1;
    }

    .about {
        grid-area: 1 / 2 / 3 / 3;
    }

    .contact {
        grid-area: 3 / 2;
    }

    .about,
    .contact {
        padding-right: 1.5rem;
    }

    /* down to the rule under Contact */
    .vline {
        margin-bottom: -12px;
    }

    .v-aside {
        grid-column: 2;
    }
}

@media (prefers-reduced-motion: no-preference) {
    .menu {
        animation: fade 0.6s 0.7s both;
    }
}

@keyframes fade {
    from {
        opacity: 0;
    }
}
</style>
