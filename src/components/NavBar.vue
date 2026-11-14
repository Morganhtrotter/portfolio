<template>
    <header class="nav-outer">
        <a href="#intro" class="skip">Skip to content</a>
        <nav class="nav" aria-label="Primary">
            <a
                v-for="link in nav.links"
                :key="link.href"
                :href="link.href"
                :target="link.external ? '_blank' : null"
                :rel="link.external ? 'noopener' : null"
                >{{ link.label }}</a
            >
        </nav>
    </header>
</template>

<script setup>
import { nav } from '../content'
</script>

<style scoped>
/* Plain headers over the first screen: no background, no bar, not sticky. */
.nav-outer {
    position: absolute;
    inset: 0 0 auto;
    z-index: 2;
}

.nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem clamp(1rem, 4vw, 3.5rem);
    padding: 1.4rem var(--gutter);
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.nav a:hover {
    text-decoration: underline;
    text-underline-offset: 0.3em;
}

/* Hidden until it receives keyboard focus */
.skip {
    position: absolute;
    left: var(--gutter);
    top: 0.75rem;
    z-index: 3;
    padding: 0.5rem 0.9rem;
    background: var(--ink);
    color: var(--paper);
    font-weight: 700;
    transform: translateY(-200%);
}

.skip:focus {
    transform: none;
}

@media (prefers-reduced-motion: no-preference) {
    .nav {
        animation: fade 0.6s 0.7s both;
    }
}

@keyframes fade {
    from {
        opacity: 0;
    }
}
</style>
