<script setup>
import { onMounted, ref } from 'vue'
import Home from './components/Home.vue'
import ItemModal from './components/ItemModal.vue'
import { sections } from './sections'
import { theme } from './modalTheme'

const home = ref(null)
const modal = ref(null)
const modalOpen = ref(false)

// Once the page has loaded and gone idle, fetch the project screenshots so a project opens
// without a blank frame.
function preloadScreenshots() {
    const idle = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 500))
    idle(() => {
        for (const item of sections.flatMap((section) => section.items)) {
            if (item.props?.project) new Image().src = item.props.project.image
        }
    })
}

onMounted(() => {
    if (document.readyState === 'complete') preloadScreenshots()
    else addEventListener('load', preloadScreenshots, { once: true })
})
</script>

<template>
    <Home
        ref="home"
        :class="{ dimmed: modalOpen && theme.open === 'card' }"
        @open="(...args) => modal.open(...args)"
    />
    <ItemModal ref="modal" :screen="home?.$el" @toggle="modalOpen = $event" />
</template>

<style scoped>
/* While a card is open the screen behind fades back */
.home {
    transition:
        opacity 0.55s cubic-bezier(0.7, 0, 0.2, 1),
        transform 0.55s cubic-bezier(0.7, 0, 0.2, 1);
}

.home.dimmed {
    opacity: 0.2;
}

@media (prefers-reduced-motion: no-preference) {
    .home.dimmed {
        transform: scale(0.97);
    }
}

@media (prefers-reduced-motion: reduce) {
    .home {
        transition: none;
    }
}
</style>
