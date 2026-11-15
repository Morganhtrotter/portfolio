<template>
    <section
        class="skills"
        :class="{ 'in-modal': inModal }"
        :aria-labelledby="inModal ? null : 'skills-heading'"
    >
        <h2 v-if="!inModal" id="skills-heading">{{ capabilities.heading }}</h2>
        <p class="intro">{{ capabilities.intro }}</p>
        <dl>
            <div v-for="group in capabilities.groups" :key="group.label">
                <dt>{{ group.label }}</dt>
                <dd>{{ group.skills.join(' / ') }}</dd>
            </div>
        </dl>
    </section>
</template>

<script setup>
import { capabilities } from '../content'

// On the first screen it's small running text; in the modal (small screens) it's set larger.
defineProps({ inModal: { type: Boolean, default: false } })
</script>

<style scoped>
/* Every skill, always visible. Nothing to click. */
h2 {
    margin-bottom: 0.3rem;
    font: 700 0.8rem var(--font-body);
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

.intro {
    margin-bottom: 0.8rem;
    font-size: 0.72rem;
    font-style: italic;
    line-height: 1.4;
}

dl {
    display: grid;
    gap: 0.7rem;
    font-size: 0.75rem;
    line-height: 1.4;
}

dt {
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
}

.in-modal {
    min-height: 100%;
    display: grid;
    align-content: end;
}

.in-modal .intro {
    font-size: 0.9rem;
}

.in-modal dl {
    gap: 1.25rem;
    font-size: 1.05rem;
}
</style>
