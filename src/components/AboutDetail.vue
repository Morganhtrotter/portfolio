<template>
    <div class="stack">
        <h3 class="big">{{ about.heading }}</h3>
        <p v-for="paragraph in about.paragraphs" :key="paragraph" class="measure copy">
            {{ paragraph }}
        </p>
    </div>
</template>

<script setup>
import { about } from '../content'
</script>

<style scoped>
.copy {
    font-size: 1.35em;
}
</style>
