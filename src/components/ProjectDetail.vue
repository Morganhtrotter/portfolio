<template>
    <article class="project">
        <figure class="shot">
            <span class="bar" aria-hidden="true"><i /><i /><i /></span>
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
    display: flex;
    flex-direction: column;
}

.shot img {
    display: block;
    width: 100%;
    min-height: 0;
    object-fit: contain;
    object-position: left top;
}

.bar {
    display: none;
}

@media (max-width: 47.99rem) {
    .project {
        grid-template-columns: 1fr;
        height: auto;
    }

    .shot {
        aspect-ratio: 16 / 10;
        margin: 0 !important;
    }
}
</style>

<!-- Not scoped: these depend on settings carried by the modal's frame (ItemModal.vue) -->
<style>
/* ---- Where the image sits (data-image) ---- */

/* Framed: the whole screenshot, uncropped, in a thin frame the colour of the text */
.frame[data-image='framed'] .project .shot,
.frame[data-image='window'] .project .shot {
    align-self: start;
    max-height: 100%;
    border: 1.5px solid currentColor;
}

.frame[data-image='framed'] .project .shot {
    padding: clamp(0.4rem, 1.2cqi, 0.9rem);
}

/* Window: the same, under a browser-style title bar */
.frame[data-image='window'] .project .bar {
    flex: none;
    display: flex;
    gap: 0.35rem;
    align-items: center;
    height: 1.6rem;
    padding: 0 0.6rem;
    border-bottom: 1.5px solid currentColor;
}

.frame[data-image='window'] .project .bar i {
    width: 0.55rem;
    height: 0.55rem;
    border: 1.5px solid currentColor;
    border-radius: 50%;
}

/* Fade: fills the column and dissolves into the background at its right and bottom edges */
.frame[data-image='fade'] .project .shot img,
.frame[data-image='bleed'] .project .shot img {
    height: 100%;
    object-fit: cover;
}

.frame[data-image='fade'] .project .shot img {
    mask-image:
        linear-gradient(to right, #000 55%, transparent), linear-gradient(#000 60%, transparent);
    mask-composite: intersect;
}

/* Bleed: anchored to the bottom-left corner, running off both edges */
.frame[data-image='bleed'] .project .shot {
    margin: 0 0 calc(-1 * var(--gutter)) calc(-1 * var(--gutter));
}

/* ---- How the image is coloured (data-image-colour) ---- */

/* Duotone: greyscale, mapped onto the item's two colours. On a light background the screenshot's
   white becomes the background colour; on a dark one it's inverted first, so the same holds. */
.frame:not([data-image-colour='original']) .project .shot img {
    filter: grayscale(1) contrast(1.1);
    mix-blend-mode: multiply;
}

.frame[data-tone='dark']:not([data-image-colour='original']) .project .shot img {
    filter: grayscale(1) invert(1) contrast(1.1);
    mix-blend-mode: screen;
}

/* Duotone until hovered, then the real colours */
.frame[data-image-colour='hover'] .project .shot:hover img {
    filter: none;
    mix-blend-mode: normal;
}
</style>
