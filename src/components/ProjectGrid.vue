<template>
    <section :id="section.id" class="section projects">
        <div class="projects-head">
            <h2>{{ section.heading }}</h2>
            <span class="count"
                >{{ section.projects.length.toString().padStart(2, '0') }} case studies</span
            >
        </div>

        <div class="projects-grid">
            <article v-for="project in section.projects" :key="project.title" class="project-card">
                <div class="thumb" :style="{ backgroundImage: `url(${project.image})` }">
                    <span class="mark">{{ project.mark }}</span>
                </div>
                <div class="card-body">
                    <p class="kicker">
                        {{ project.kicker }}
                    </p>
                    <h3>{{ project.headline }}</h3>
                    <p class="outcome">
                        {{ project.outcome }}
                    </p>
                    <ul class="tags">
                        <li v-for="tag in project.tags" :key="tag">
                            {{ tag }}
                        </li>
                    </ul>
                    <div class="links">
                        <a :href="project.demoUrl" target="_blank" rel="noopener">View project</a>
                        <a :href="project.repoUrl" target="_blank" rel="noopener">GitHub</a>
                    </div>
                </div>
            </article>
        </div>
    </section>
</template>

<script setup>
// One grid for both project lists (Featured work and Archive); the list is passed in from content.js.
defineProps({
    section: { type: Object, required: true },
})
</script>

<style scoped>
.projects {
    padding-top: clamp(2rem, 5vw, 3rem);
    padding-bottom: clamp(2.5rem, 6vw, 4rem);
}

.projects-head {
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-top: 1.5rem;
    margin-bottom: 1.5rem;
}

.projects-head h2 {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(1.4rem, 3vw, 1.9rem);
    color: var(--ink);
    margin: 0;
}

.count {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
}

.projects-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
}

.project-card {
    background: var(--surface);
    padding: 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.project-card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: stretch;
    gap: 1.75rem;
}

.project-card:last-child:nth-child(odd) .thumb {
    flex: 0 0 20rem;
    height: auto;
}

.card-body {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.project-card:last-child:nth-child(odd) .card-body {
    flex: 1;
    min-width: 0;
}

@media (max-width: 46rem) {
    .project-card:last-child:nth-child(odd) {
        flex-direction: column;
    }

    .project-card:last-child:nth-child(odd) .thumb {
        flex: none;
        height: 9rem;
    }
}

.thumb {
    height: 9rem;
    border-radius: var(--radius);
    border: 1px solid var(--line);
    background-color: var(--paper);
    background-size: cover;
    background-position: center;
    position: relative;
}

.thumb .mark {
    position: absolute;
    top: 0.6rem;
    left: 0.7rem;
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--surface);
    background: var(--accent);
    padding: 0.1rem 0.4rem;
    border-radius: 2px;
}

.kicker {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--accent);
    margin: 0;
}

.project-card h3 {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.15rem;
    line-height: 1.15;
    color: var(--ink);
    margin: 0;
}

.outcome {
    font-family: var(--font-body);
    font-size: 0.92rem;
    color: var(--muted);
    margin: 0;
}

.tags {
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
    margin: auto 0 0;
    padding-top: 0.4rem;
    padding-left: 0;
}

.tags li {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    border: 1px solid var(--line);
    border-radius: 2px;
    padding: 0.2rem 0.45rem;
    color: var(--muted);
}

.links {
    display: flex;
    gap: 1rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
}

.links a {
    color: var(--ink);
    text-decoration: underline;
    text-underline-offset: 3px;
}

@media (max-width: 42rem) {
    .projects-grid {
        grid-template-columns: 1fr;
    }
}
</style>
