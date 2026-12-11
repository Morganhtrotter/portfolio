<template>
    <h3 class="title">{{ item.title }}</h3>
    <p class="sub">{{ item.sub }}</p>
    <p v-if="item.kicker" class="kicker">{{ item.kicker }}</p>
    <p v-if="item.head" class="head">{{ item.head }}</p>
    <p class="copy">{{ item.body }}</p>
    <p v-if="item.more" class="copy">{{ item.more }}</p>

    <dl v-if="item.facts" class="facts">
        <div v-for="[label, value] in item.facts" :key="label">
            <dt class="small">{{ label }}</dt>
            <dd>{{ value }}</dd>
        </div>
    </dl>

    <template v-for="[group, skills] in item.skills ?? []" :key="group">
        <p class="small">{{ group }}</p>
        <ul class="chips">
            <li v-for="skill in skills" :key="skill">{{ skill }}</li>
        </ul>
    </template>

    <ul v-if="item.tags" class="chips" aria-label="Built with">
        <li v-for="tag in item.tags" :key="tag">{{ tag }}</li>
    </ul>

    <p v-if="item.links" class="links">
        <a
            v-for="link in item.links"
            :key="link.href"
            :href="link.href"
            :target="/^https?:|\.pdf$/.test(link.href) ? '_blank' : null"
            :rel="/^https?:|\.pdf$/.test(link.href) ? 'noopener' : null"
            >{{ link.label }}</a
        >
    </p>
</template>

<script setup>
defineProps({ item: { type: Object, required: true } })
</script>

<style scoped>
.title {
    font-size: 1.375rem;
    line-height: 1.15;
    font-weight: 600;
}
.sub {
    color: var(--muted);
}
.kicker {
    font-size: 0.8125rem;
    color: var(--muted);
}
.head {
    margin-top: 0.9rem;
    max-width: 30em;
    font-size: 1.125rem;
    line-height: 1.2;
    font-weight: 700;
    text-wrap: balance;
}
.copy {
    margin-top: 0.6rem;
    max-width: 34em;
}
.small {
    margin-top: 0.9rem;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
}
.chips {
    margin-top: 0.6rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
}
.chips li {
    padding: 0.2rem 0.55rem;
    border: 1px solid currentColor;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
}
.facts {
    margin-top: 0.3rem;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(11rem, 1fr));
    gap: 0 1.25rem;
}
.facts dt {
    margin-top: 0.6rem;
}
.facts dd {
    font-weight: 600;
}
.links {
    margin-top: 0.9rem;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem 1.25rem;
    font-weight: 700;
}
.links a {
    text-decoration: underline;
    text-underline-offset: 0.2em;
}
</style>
