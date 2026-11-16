<script setup>
import { onMounted, ref } from 'vue'
import Home from './components/Home.vue'
import ItemModal from './components/ItemModal.vue'
import { sections } from './sections'

const home = ref(null)
const modal = ref(null)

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
    <Home ref="home" @open="(...args) => modal.open(...args)" />
    <ItemModal ref="modal" :screen="home?.$el" />
</template>
