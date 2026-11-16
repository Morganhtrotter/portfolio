<template>
    <dialog
        ref="dialog"
        class="modal"
        aria-labelledby="modal-label"
        @cancel.prevent="close"
        @keydown.arrow-right="step(1)"
        @keydown.arrow-left="step(-1)"
    >
        <!-- The frame carries its own colours, so a copy of it (the cube transition makes many)
             looks the same wherever it's placed -->
        <div
            v-if="item"
            ref="frame"
            class="frame"
            :style="{ '--m-bg': colour.bg, '--m-fg': colour.fg }"
            :data-tone="colour.tone"
        >
            <header class="top">
                <p id="modal-label" class="label">
                    {{ section.heading }} · {{ item.label
                    }}<template v-if="openable.length > 1">
                        · {{ openable.indexOf(item) + 1 }} / {{ openable.length }}</template
                    >
                </p>
                <div class="controls">
                    <template v-if="openable.length > 1">
                        <button type="button" aria-label="Previous item" @click="step(-1)">
                            ←
                        </button>
                        <button type="button" aria-label="Next item" @click="step(1)">→</button>
                    </template>
                    <button type="button" @click="close">Close ✕</button>
                </div>
            </header>
            <div ref="body" class="body">
                <component :is="item.component" v-bind="item.props" @go="go" />
            </div>
        </div>
    </dialog>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { sections } from '../sections'
import { colourFor } from '../modalTheme'
import { cubeFlip } from '../cubes'

// screen: the home screen's element, which the cube transition turns from and back to
const props = defineProps({ screen: { type: Object, default: null } })

const dialog = ref(null)
const frame = ref(null)
const body = ref(null)
const current = ref(null) // { s, i }: indexes into sections and that section's items
let opener = null
let turning = false // a cube transition is running; ignore input until it ends

const section = computed(() => current.value && sections[current.value.s])
const item = computed(() => current.value && section.value.items[current.value.i])
// Links (the résumé) are in the menu but don't open here, so stepping and the count skip them.
const openable = computed(() => section.value.items.filter((it) => !it.href))
const colour = computed(() => (item.value ? colourFor(item.value) : {}))

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

async function show(s, i) {
    current.value = { s, i }
    await nextTick()
    body.value.scrollTop = 0
}

// The screen turns over as cubes from one screen to the other; with reduced motion it just changes.
async function turn(from, to) {
    if (reducedMotion.matches) return
    turning = true
    await cubeFlip(dialog.value, from, to)
    turning = false
}

async function open(s, i, from) {
    if (turning) return
    opener = from
    await show(s, i)
    dialog.value.showModal()
    await turn(props.screen, frame.value)
}

// Moves to another item while open
async function move(s, i) {
    if (turning) return
    const before = frame.value.cloneNode(true)
    await show(s, i)
    await turn(before, frame.value)
}

function step(by) {
    const list = openable.value
    const next = list[(list.indexOf(item.value) + by + list.length) % list.length]
    move(current.value.s, section.value.items.indexOf(next))
}

// Opens another section's first item, e.g. the intro's "Get in touch" button
function go(id) {
    const s = sections.findIndex((sec) => sec.id === id)
    if (s >= 0) move(s, 0)
}

// The cubes turn back to the home screen, then the dialog closes and focus goes back to the
// item clicked.
async function close() {
    if (!dialog.value.open || turning) return
    await turn(frame.value, props.screen)
    dialog.value.close()
    opener?.focus()
}

defineExpose({ open })
</script>

<style scoped>
/* A full screen in the item's own colour (modalTheme.js) */
.modal {
    inset: 0;
    margin: 0;
    padding: 0;
    width: 100vw;
    height: 100svh;
    max-width: none;
    max-height: none;
    border: 0;
    background: var(--paper);
    overflow: hidden;
}

.modal :focus-visible {
    outline-color: currentColor;
}

.frame {
    height: 100%;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    gap: clamp(1rem, 2.5vw, 2rem);
    padding: var(--gutter);
    background: var(--m-bg);
    color: var(--m-fg);
}

.top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 1rem;
}

.controls {
    display: flex;
    gap: 0.5rem;
}

.controls button {
    padding: 0.3rem 0.7rem;
    border: 1.5px solid currentColor;
    background: none;
    color: inherit;
    font: 700 0.75rem var(--font-body);
    letter-spacing: 0.1em;
    text-transform: uppercase;
    white-space: nowrap;
}

.controls button:hover {
    background: var(--m-fg);
    color: var(--m-bg);
}

/* Content is sized to fit; it only scrolls as a fallback on very small screens. */
.body {
    min-height: 0;
    overflow: auto;
    container-type: size; /* type inside scales with the screen's free space */
}
</style>
