<script setup>
import { ref } from 'vue'
import Home from './components/Home.vue'
import ItemModal from './components/ItemModal.vue'

const modal = ref(null)
const modalOpen = ref(false)
</script>

<template>
    <Home :class="{ dimmed: modalOpen }" @open="(...args) => modal.open(...args)" />
    <ItemModal ref="modal" @toggle="modalOpen = $event" />
</template>

<style scoped>
/* While a modal is open the screen behind fades back */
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
