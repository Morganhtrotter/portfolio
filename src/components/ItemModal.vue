<template>
    <dialog
        ref="dialog"
        class="modal"
        :class="{ closing }"
        aria-labelledby="modal-label"
        @cancel.prevent="close"
        @click="$event.target === dialog && close()"
        @keydown.arrow-right="step(1)"
        @keydown.arrow-left="step(-1)"
        @animationend="$event.target === dialog && closing && finish()"
    >
        <div v-if="item" class="frame">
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

const emit = defineEmits(['toggle'])

const dialog = ref(null)
const body = ref(null)
const current = ref(null) // { s, i }: indexes into sections and that section's items
const closing = ref(false)
let opener = null

const section = computed(() => current.value && sections[current.value.s])
const item = computed(() => current.value && section.value.items[current.value.i])
// Links (the résumé) are in the menu but don't open here, so stepping and the count skip them.
const openable = computed(() => section.value.items.filter((it) => !it.href))

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')

async function show(s, i) {
    current.value = { s, i }
    await nextTick()
    body.value.scrollTop = 0
}

async function open(s, i, from) {
    opener = from
    closing.value = false
    emit('toggle', true)
    await show(s, i)
    dialog.value.showModal()
}

function step(by) {
    const list = openable.value
    const next = list[(list.indexOf(item.value) + by + list.length) % list.length]
    show(current.value.s, section.value.items.indexOf(next))
}

// Opens another section's first item, e.g. the intro's "Get in touch" button
function go(id) {
    const s = sections.findIndex((sec) => sec.id === id)
    if (s >= 0) show(s, 0)
}

// The closing fade plays first, then the dialog closes and focus goes back to the item clicked.
function close() {
    if (!dialog.value.open || closing.value) return
    emit('toggle', false)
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
/* A centred card in the page's own orange, framed in ink */
.modal {
    inset: 0;
    margin: auto;
    padding: 0;
    width: min(70rem, 100vw - 2 * var(--gutter));
    height: min(44rem, 100svh - 2 * var(--gutter));
    max-width: none;
    max-height: none;
    border: 3px solid var(--ink);
    background: var(--paper);
    color: var(--ink);
    overflow: hidden;
}

.modal::backdrop {
    background: transparent;
}

.frame {
    height: 100%;
    display: grid;
    grid-template-rows: auto minmax(0, 1fr);
    gap: clamp(1rem, 2.5vw, 2rem);
    padding: var(--gutter);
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
    background: var(--ink);
    color: var(--paper);
}

/* Content is sized to fit; it only scrolls as a fallback on very small screens. */
.body {
    min-height: 0;
    overflow: auto;
    container-type: size; /* type inside scales with the modal, not the window */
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
    .modal[open] {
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
