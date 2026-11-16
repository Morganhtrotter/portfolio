<template>
    <div>
        <h2>{{ section.label }}</h2>
        <ul>
            <li v-for="(item, i) in section.items" :key="item.key">
                <component
                    :is="item.href ? 'a' : 'button'"
                    class="item"
                    v-bind="
                        item.href
                            ? { href: item.href, target: '_blank', rel: 'noopener' }
                            : { type: 'button', 'aria-haspopup': 'dialog' }
                    "
                    @click="!item.href && emit('open', i, $event.currentTarget)"
                >
                    <span class="n" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
                    <span class="name">{{ item.label }}</span>
                </component>
            </li>
        </ul>
    </div>
</template>

<script setup>
defineProps({ section: { type: Object, required: true } })

const emit = defineEmits(['open'])
</script>

<style scoped>
/* The header is a label, not a link; the numbered items under it are what you click. */
h2 {
    margin-bottom: 0.6rem;
    font: 800 0.8rem var(--font-body);
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

ul {
    display: grid;
    gap: 0.2rem;
    justify-items: start;
}

/* Number, then name, in plain text; the names line up in a column */
.item {
    display: inline-flex;
    align-items: baseline;
    gap: 0.6em;
    min-height: 24px; /* the minimum touch target */
    padding: 0.1rem 0;
    border: 0;
    background: none;
    color: inherit;
    font: 700 0.82rem / 1.45 var(--font-body);
    text-align: left;
}

.n {
    min-width: 1.4em;
    font-weight: 800;
    font-variant-numeric: tabular-nums;
}

.item:hover span {
    text-decoration: underline;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.25em;
}

/* Short screens (a phone on its side): tighter so the menu and title both fit */
@media (max-height: 30rem) {
    h2 {
        margin-bottom: 0.3rem;
    }

    ul {
        gap: 0;
    }

    .item {
        padding: 0;
        font-size: 0.72rem;
    }
}
</style>
