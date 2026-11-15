<template>
    <div class="stack">
        <p class="measure">{{ contact.intro }}</p>
        <a :href="`mailto:${contact.email}`" class="mail">{{ contact.email }} →</a>
        <p class="links">
            <a
                v-for="link in contact.links"
                :key="link.href"
                :href="link.href"
                :target="link.external ? '_blank' : null"
                :rel="link.external ? 'noopener' : null"
                >{{ link.label }}</a
            >
            <a :href="menu.resume.href" target="_blank" rel="noopener">{{ menu.resume.label }}</a>
        </p>
        <p class="label">{{ contact.footer.join(' · ') }}</p>
    </div>
</template>

<script setup>
import { contact, menu } from '../content'
</script>

<style scoped>
.mail {
    display: block;
    margin: 1rem 0 1.5rem -0.03em;
    font: 900 clamp(1.8rem, min(7.5cqi, 14cqb), 9.5rem) / 0.86 var(--font-display);
    text-transform: uppercase;
    overflow-wrap: anywhere;
}

.mail:hover {
    text-decoration: underline;
    text-decoration-thickness: 0.05em;
}
</style>
