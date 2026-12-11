<template>
    <dialog
        ref="dialog"
        class="screen"
        aria-labelledby="screen-label"
        :style="section && { '--d': section.dark, '--l': section.light }"
        @close="onClose"
    >
        <template v-if="section">
            <!-- The highlighted item's photo, and its screenshot when it has one -->
            <div class="pics">
                <template v-for="(item, i) in section.items" :key="i">
                    <img
                        class="ph"
                        :class="{ on: i === active }"
                        :src="item.photo.src"
                        :srcset="item.photo.srcset"
                        sizes="(max-width: 47.99rem) 100vw, 60vw"
                        alt=""
                        decoding="async"
                    />
                    <img
                        v-if="item.shot"
                        class="shot"
                        :class="{ on: i === active }"
                        :src="item.shot"
                        :alt="`Screenshot: ${item.head}`"
                        :aria-hidden="i === active ? null : 'true'"
                        decoding="async"
                    />
                </template>
            </div>

            <div ref="list" class="list">
                <header>
                    <p id="screen-label" class="label">{{ section.label }}</p>
                    <button type="button" class="label" autofocus @click="dialog.close()">
                        Close
                    </button>
                </header>
                <h2>{{ section.line }}</h2>
                <article
                    v-for="(item, i) in section.items"
                    :key="i"
                    class="it"
                    :class="{ on: i === active }"
                    tabindex="0"
                    @mouseenter="active = i"
                    @focusin="active = i"
                >
                    <SectionItem :item="item" />
                </article>
            </div>
        </template>
    </dialog>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import { sections } from '../content'
import SectionItem from './SectionItem.vue'

const dialog = ref(null)
const list = ref(null)
const section = ref(null)
const active = ref(0) // the highlighted item
let opener = null

async function open(id, from) {
    opener = from
    section.value = sections.find((s) => s.id === id)
    active.value = 0
    await nextTick()
    list.value.scrollTop = 0
    dialog.value.showModal()
}

// Esc and Close both end here; focus goes back to the word that opened the section
function onClose() {
    opener?.focus()
}

defineExpose({ open })
</script>

<style scoped>
.screen {
    inset: 0;
    margin: 0;
    padding: 0;
    width: 100vw;
    height: 100dvh;
    max-width: none;
    max-height: none;
    border: 0;
    background: var(--paper);
    color: var(--ink);
    overflow: hidden;
}
.screen[open] {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(22rem, 40vw);
    animation: up 0.6s var(--ease);
}
@keyframes up {
    from {
        clip-path: inset(100% 0 0);
    }
    to {
        clip-path: inset(0);
    }
}
.screen :focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -4px;
}

.pics {
    position: relative;
    overflow: hidden;
    background: var(--ink);
}
.ph {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.5s;
}
.shot {
    position: absolute;
    left: 50%;
    top: 46%;
    width: min(78%, 60rem);
    max-height: 72%;
    object-fit: cover;
    object-position: left top;
    transform: translate(-50%, -50%);
    box-shadow: 0 1.5rem 4rem #0009;
    opacity: 0;
    transition: opacity 0.5s;
}
.ph.on,
.shot.on {
    opacity: 1;
}

.list {
    display: flex;
    flex-direction: column;
    overflow: auto;
}
.list header {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding: var(--pad);
}
.label {
    font-size: 0.8125rem;
    font-weight: 700;
}
h2 {
    font-size: clamp(1.5rem, 2.3vw, 2.5rem);
    line-height: 1.04;
    font-weight: 500;
    letter-spacing: -0.015em;
    text-wrap: balance;
    padding: var(--pad) var(--pad) 2rem;
}

.it {
    padding: var(--pad);
    transition:
        background 0.3s,
        color 0.3s;
}
.it.on {
    background: var(--l);
    color: var(--d);
}
/* SectionItem's grey lines take the highlight colour too */
.it.on :deep(:is(.sub, .kicker)) {
    color: inherit;
}

@media (max-width: 47.99rem) {
    .screen[open] {
        grid-template: 34dvh minmax(0, 1fr) / 1fr;
    }
    .shot {
        top: 50%;
        width: 86%;
        max-height: 82%;
    }
    h2 {
        padding-bottom: 1rem;
    }
}
</style>
