<template>
    <!-- Playground for the modal redesign. Loaded on the dev server only (see ItemModal.vue). -->
    <div class="options" @keydown.stop>
        <label v-for="option in OPTIONS" :key="option.key">
            {{ option.label }}
            <select v-model="theme[option.key]">
                <option v-for="[value, text] in option.choices" :key="value" :value="value">
                    {{ text }}
                </option>
            </select>
        </label>
        <button type="button" @click="copy">{{ copied ? 'Copied' : 'Copy settings' }}</button>
    </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { theme } from '../modalTheme'

const OPTIONS = [
    {
        key: 'open',
        label: 'Opens as',
        choices: [
            ['cubes', 'Full screen, cubes'],
            ['card', 'Card, fade'],
        ],
    },
    {
        key: 'cubes',
        label: 'Cubes',
        choices: [
            [5, 'Large'],
            [8, 'Medium'],
            [12, 'Small'],
            [18, 'Tiny'],
        ],
    },
    {
        key: 'palette',
        label: 'Colours',
        choices: [
            ['bright', 'Bright'],
            ['earthy', 'Earthy'],
            ['cool', 'Cool'],
            ['neon', 'Neon'],
        ],
    },
    {
        key: 'assign',
        label: 'One per',
        choices: [
            ['item', 'Item'],
            ['section', 'Section'],
        ],
    },
    {
        key: 'image',
        label: 'Image',
        choices: [
            ['framed', 'Framed'],
            ['window', 'Browser window'],
            ['fade', 'Fade into card'],
            ['bleed', 'Bleed off corner'],
        ],
    },
    {
        key: 'imageColour',
        label: 'Image colour',
        choices: [
            ['duotone', 'Duotone'],
            ['hover', 'Duotone, real on hover'],
            ['original', 'Original'],
        ],
    },
]

// Settings live in the URL hash, so a reload or a shared link keeps them (read in modalTheme.js)
watch(theme, () => history.replaceState(null, '', '#' + encodeURIComponent(JSON.stringify(theme))))

const copied = ref(false)
async function copy() {
    const lines = OPTIONS.map(
        (o) => `${o.label}: ${o.choices.find(([v]) => v === theme[o.key])[1]}`
    )
    await navigator.clipboard.writeText([...lines, `Link: ${location.href}`].join('\n'))
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
}
</script>

<style scoped>
.options {
    position: absolute;
    top: 0.25rem;
    left: 50%;
    z-index: 5;
    transform: translateX(-50%);
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.25rem 0.75rem;
    width: max-content;
    max-width: calc(100% - 1rem);
    align-items: center;
    padding: 0.2rem 0.5rem;
    background: #fff;
    color: #000;
    border: 1px solid #000;
    font:
        500 11px/1.2 ui-monospace,
        monospace;
    white-space: nowrap;
}

select,
button {
    font: inherit;
    color: inherit;
    background: #fff;
    border: 1px solid #000;
    padding: 0.1rem 0.25rem;
}
</style>
