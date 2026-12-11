<template>
    <div class="home">
        <header class="top">
            <a class="who" href="/">{{ site.name }}</a>
            <span class="role">{{ site.role }}</span>
            <span class="city">{{ site.city }}</span>
            <nav aria-label="Contact">
                <a
                    v-for="link in site.nav"
                    :key="link.label"
                    :href="link.href"
                    :target="link.href.endsWith('.pdf') ? '_blank' : null"
                    :rel="link.href.endsWith('.pdf') ? 'noopener' : null"
                    >{{ link.label }}</a
                >
            </nav>
        </header>

        <main class="stage" :class="{ lit: active }">
            <img
                class="ph rest"
                :src="home.photo.src"
                :srcset="home.photo.srcset"
                sizes="100vw"
                alt=""
                fetchpriority="high"
            />
            <!-- Each section's photo, in colour. Added once the page is idle so they don't
                 compete with the resting photo. -->
            <template v-if="ready">
                <img
                    v-for="section in sections"
                    :key="section.id"
                    class="ph pick"
                    :class="{ on: active === section.id }"
                    :src="section.photo.src"
                    :srcset="section.photo.srcset"
                    sizes="100vw"
                    alt=""
                    decoding="async"
                />
            </template>
            <h1>
                <template v-for="(part, i) in home.sentence" :key="i">
                    <template v-if="typeof part === 'string'">{{ part }}</template>
                    <button
                        v-else
                        type="button"
                        @mouseenter="active = part.section"
                        @mouseleave="active = null"
                        @focus="active = part.section"
                        @blur="active = null"
                        @click="emit('open', part.section, $event.currentTarget)"
                    >
                        {{ part.text }}
                    </button>
                </template>
            </h1>
            <p class="cr">{{ credit.subject }}. Photo: {{ credit.by }}</p>
        </main>
    </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { home, sections, site } from '../content'

const emit = defineEmits(['open'])

const active = ref(null) // the id of the section whose word is hovered or focused
const ready = ref(false)
const credit = computed(
    () => sections.find((section) => section.id === active.value)?.photo ?? home.photo
)

onMounted(() => {
    const idle = () =>
        (window.requestIdleCallback ?? ((fn) => setTimeout(fn, 300)))(() => (ready.value = true))
    if (document.readyState === 'complete') idle()
    else addEventListener('load', idle, { once: true })
})
</script>

<style scoped>
/* One screen: a header strip over the stage */
.home {
    height: 100svh;
    display: grid;
    grid-template-rows: var(--bar) minmax(0, 1fr);
    background: var(--ink);
    color: var(--paper);
}

.top {
    display: flex;
    align-items: center;
    gap: 2rem;
    padding-inline: var(--pad);
}
.who {
    font-weight: 800;
}
.role,
.city {
    color: var(--muted-on-ink);
}
.top nav {
    margin-left: auto;
    display: flex;
    gap: 1.5rem;
}
.top nav a:hover {
    text-decoration: underline;
    text-underline-offset: 0.25em;
}

.stage {
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    background: #111;
}
.ph {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition:
        opacity 0.7s,
        filter 0.7s,
        transform 1.6s var(--ease);
}
.rest {
    filter: brightness(0.56) contrast(1.1);
}
.pick {
    opacity: 0;
    transform: scale(1.04);
    filter: brightness(0.55) saturate(1.2);
}
.pick.on {
    opacity: 1;
    transform: none;
}

h1 {
    position: relative;
    padding-inline: max(16px, 9vw);
    max-width: 80rem;
    font: 300 clamp(1.875rem, 4.5vw, 4.75rem) / 1.12 var(--font-serif);
    letter-spacing: -0.018em;
    text-wrap: pretty;
    text-shadow: 0 0 0.6em #0006;
}
h1 button {
    display: inline;
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.14em;
}
.lit h1 button:is(:hover, :focus-visible) {
    text-decoration-thickness: 3px;
}
h1 button:focus-visible {
    outline: 2px solid var(--paper);
    outline-offset: 0.12em;
}

.cr {
    position: absolute;
    left: max(16px, 9vw);
    bottom: var(--pad);
    font-size: 0.8125rem;
    text-shadow: 0 0 6px #000;
}

@media (max-width: 47.99rem) {
    .role,
    .city {
        display: none;
    }
    .top nav {
        gap: 1rem;
    }
}
</style>
