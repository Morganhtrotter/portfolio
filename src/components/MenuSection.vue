<template>
    <div>
        <h2>{{ section.label }}</h2>
        <ul>
            <li v-for="(item, i) in section.items" :key="item.key">
                <a v-if="item.href" class="item" :href="item.href" target="_blank" rel="noopener">{{
                    item.label
                }}</a>
                <button
                    v-else
                    type="button"
                    class="item"
                    aria-haspopup="dialog"
                    @click="emit('open', i, $event.currentTarget)"
                >
                    {{ item.label }}
                </button>
            </li>
        </ul>
    </div>
</template>

<script setup>
defineProps({ section: { type: Object, required: true } })

const emit = defineEmits(['open'])
</script>

<style scoped>
/* The header is a label, not a link; the outlined items under it are what you click. */
h2 {
    margin-bottom: 0.6rem;
    font: 700 0.8rem var(--font-body);
    letter-spacing: 0.14em;
    text-transform: uppercase;
}

ul {
    display: grid;
    gap: 0.35rem;
    justify-items: start;
}

.item {
    display: inline-block;
    padding: 0.2rem 0.6rem;
    border: 1.5px solid currentColor;
    background: none;
    color: inherit;
    font: inherit;
    font-size: 0.82rem;
    line-height: 1.45;
    text-align: left;
}

.item:hover {
    background: var(--ink);
    color: var(--paper);
}

/* Short screens (a phone on its side): tighter items so the menu and title both fit */
@media (max-height: 30rem) {
    h2 {
        margin-bottom: 0.3rem;
    }

    ul {
        gap: 0.2rem;
    }

    .item {
        padding: 0.05rem 0.45rem;
        font-size: 0.72rem;
    }
}
</style>
