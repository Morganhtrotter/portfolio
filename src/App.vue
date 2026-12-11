<script setup>
import { ref } from 'vue'
import Home from './components/Home.vue'
import SectionScreen from './components/SectionScreen.vue'

const screen = ref(null)
</script>

<template>
    <Home @open="(id, from) => screen.open(id, from)" />
    <SectionScreen ref="screen" />
</template>
