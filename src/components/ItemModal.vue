<template>
    <dialog
        ref="dialog"
        class="modal"
        :class="{ closing, full: theme.open === 'cubes' }"
        :style="colours"
        aria-labelledby="modal-label"
        @cancel.prevent="close"
        @click="$event.target === dialog && close()"
        @keydown.arrow-right="step(1)"
        @keydown.arrow-left="step(-1)"
        @animationend="$event.target === dialog && closing && finish()"
    >
        <!-- The frame carries its own colours and image settings, so a copy of it (the cube
             transition makes many) looks the same wherever it's placed -->
        <div
            v-if="item"
            ref="frame"
            class="frame"
            :style="colours"
            :data-tone="colour.tone"
            :data-image="theme.image"
            :data-image-colour="theme.imageColour"
        >
            <ModalOptions v-if="ModalOptions" />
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
import { computed, defineAsyncComponent, nextTick, ref } from 'vue'
import { sections } from '../sections'
import { colourFor, theme } from '../modalTheme'
import { cubeFlip } from '../cubes'

// Playground for the modal redesign: dev server only, never part of a build
const ModalOptions = import.meta.env.DEV
    ? defineAsyncComponent(() => import('./ModalOptions.vue'))
    : null

// screen: the home screen's element, which the cube transition turns from and back to
const props = defineProps({ screen: { type: Object, default: null } })
const emit = defineEmits(['toggle'])

const dialog = ref(null)
const frame = ref(null)
const body = ref(null)
const current = ref(null) // { s, i }: indexes into sections and that section's items
const closing = ref(false)
let opener = null
let turning = false // a cube transition is running; ignore input until it ends

const section = computed(() => current.value && sections[current.value.s])
const item = computed(() => current.value && section.value.items[current.value.i])
// Links (the résumé) are in the menu but don't open here, so stepping and the count skip them.
const openable = computed(() => section.value.items.filter((it) => !it.href))
const colour = computed(() => (item.value ? colourFor(section.value, item.value) : {}))
const colours = computed(() => ({ '--m-bg': colour.value.bg, '--m-fg': colour.value.fg }))

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const cubes = () => theme.open === 'cubes' && !reducedMotion.matches

async function show(s, i) {
    current.value = { s, i }
    await nextTick()
    body.value.scrollTop = 0
}

async function turn(from, to) {
    turning = true
    await cubeFlip(dialog.value, from, to, { cols: theme.cubes })
    turning = false
}

async function open(s, i, from) {
    if (turning) return
    opener = from
    closing.value = false
    emit('toggle', true)
    await show(s, i)
    dialog.value.showModal()
    if (cubes()) await turn(props.screen, frame.value)
}

// Moves to another item while open; with cubes, the screen turns from the old item to the new
async function move(s, i) {
    if (turning) return
    const before = cubes() ? frame.value.cloneNode(true) : null
    await show(s, i)
    if (before) await turn(before, frame.value)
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

// The way out plays first (cubes back to the home screen, or the card's fade), then the dialog
// closes and focus goes back to the item clicked.
async function close() {
    if (!dialog.value.open || closing.value || turning) return
    emit('toggle', false)
    if (cubes()) {
        await turn(frame.value, props.screen)
        return finish()
    }
    if (reducedMotion.matches) return finish()
    closing.value = true
}

function finish() {
    closing.value = false
    dialog.value.close()
    opener?.focus()
}

defineExpose({ open })
</script>

<style scoped>
/* Each item opens in its own colour (modalTheme.js). By default it's a centred card framed in
   its text colour; .full (the cube transition) fills the screen instead. */
.modal {
    inset: 0;
    margin: auto;
    padding: 0;
    width: min(70rem, 100vw - 2 * var(--gutter));
    height: min(44rem, 100svh - 2 * var(--gutter));
    max-width: none;
    max-height: none;
    border: 3px solid var(--m-fg, var(--ink));
    background: var(--m-bg, var(--paper));
    color: var(--m-fg, var(--ink));
    overflow: hidden;
}

.modal.full {
    width: 100vw;
    height: 100svh;
    border: 0;
}

.modal :focus-visible {
    outline-color: currentColor;
}

.modal::backdrop {
    background: transparent;
}

/* Stepping to another item in the card fades between the two colours */
.frame {
    height: 100%;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    gap: clamp(1rem, 2.5vw, 2rem);
    padding: var(--gutter);
    background: var(--m-bg);
    color: var(--m-fg);
    transition:
        background-color 0.45s,
        color 0.45s;
}

.full .frame {
    transition: none;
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
    container-type: size; /* type inside scales with the modal, not the window */
}

/* A bleeding image reaches past the body to the card's edge */
@media (min-width: 48rem) and (min-height: 30.01rem) {
    .frame[data-image='bleed'] .body {
        overflow: visible;
    }
}

/* Phones, upright or on their side: the modal fills the screen */
@media (max-width: 47.99rem), (max-height: 30rem) {
    .modal {
        width: 100vw;
        height: 100svh;
    }
}

/* Fade: the card fades up, and back down on close */
@media (prefers-reduced-motion: no-preference) {
    .modal[open]:not(.full) {
        animation: fade-in 0.55s cubic-bezier(0.7, 0, 0.2, 1) both;
    }

    .modal.closing {
        animation-direction: reverse;
        animation-name: fade-out;
    }
}

@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(2rem) scale(0.98);
    }
}

/* Same as fade-in; a new name makes the browser restart the animation in reverse */
@keyframes fade-out {
    from {
        opacity: 0;
        transform: translateY(2rem) scale(0.98);
    }
}
</style>
