<template>
    <div class="two">
        <div class="stack">
            <p class="label">● {{ intro.eyebrow }}</p>
            <h3 class="big mid">{{ intro.role }}</h3>
            <p class="measure">{{ intro.proof }}</p>
            <div class="ctas">
                <a
                    v-for="cta in intro.ctas"
                    :key="cta.label"
                    :href="cta.href"
                    :target="cta.external ? '_blank' : null"
                    :rel="cta.external ? 'noopener' : null"
                    class="btn"
                    @click="go($event, cta.href)"
                    >{{ cta.label }}</a
                >
            </div>
        </div>
        <div class="stack">
            <dl class="stats">
                <div v-for="stat in intro.stats" :key="stat.label">
                    <dt class="label">{{ stat.label }}</dt>
                    <dd>{{ stat.value }}</dd>
                </div>
            </dl>
            <ul class="credibility">
                <li v-for="item in intro.credibility" :key="item.label">
                    <b>{{ item.label }}</b
                    >{{ item.value }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
import { intro } from '../content'

const emit = defineEmits(['go'])

// In-page buttons ('#work', '#contact') open another item instead of following the link.
function go(event, href) {
    if (!href.startsWith('#')) return
    event.preventDefault()
    emit('go', href.slice(1))
}
</script>

<style scoped>
.ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}

.stats {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem 2.5rem;
}

/* Value above its label */
.stats div {
    display: flex;
    flex-direction: column-reverse;
}

.stats dd {
    font: 900 clamp(2.2rem, min(5cqi, 9cqb), 5.5rem) / 0.85 var(--font-display);
}

.credibility {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 2rem;
}

.credibility b {
    margin-right: 0.45em;
    font-size: 0.8em;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}
</style>
