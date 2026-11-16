<template>
    <article class="project">
        <figure class="shot">
            <img :src="project.image" :alt="`Screenshot: ${project.headline}`" decoding="async" />
        </figure>
        <div class="stack">
            <p class="label">{{ project.kicker }}</p>
            <h3 class="big mid">{{ project.headline }}</h3>
            <p class="measure">{{ project.outcome }}</p>
            <ul class="tags">
                <li v-for="tag in project.tags" :key="tag">{{ tag }}</li>
            </ul>
            <p class="links">
                <a :href="project.demoUrl" target="_blank" rel="noopener">View project ↗</a>
                <a :href="project.repoUrl" target="_blank" rel="noopener">GitHub ↗</a>
            </p>
        </div>
    </article>
</template>

<script setup>
defineProps({ project: { type: Object, required: true } })
</script>

<style scoped>
.project {
    height: 100%;
    display: grid;
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    gap: var(--gutter);
}

.shot {
    min-height: 0;
    overflow: hidden;
    background: var(--ink);
}

.shot img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: left top;
}

@media (max-width: 47.99rem) {
    .project {
        grid-template-columns: 1fr;
        height: auto;
    }

    .shot {
        aspect-ratio: 16 / 10;
    }
}
</style>
