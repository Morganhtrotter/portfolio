<template>
    <section id="archive" class="section archive">
        <div class="archive-head">
            <h2>Archive</h2>
            <span class="count"
                >{{ projects.length.toString().padStart(2, '0') }} case studies</span
            >
        </div>

        <div class="archive-grid">
            <article v-for="project in projects" :key="project.title" class="archive-card">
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
import peterPaigeImage from '../assets/peter-paige-screenshot.jpg'
import bakesImage from '../assets/438-bakes-screenshot.jpg'
import epsteinEdImage from '../assets/epstein-ed-screenshot.jpg'

const projects = [
    {
        title: 'peter-paige',
        mark: 'TV · PORTFOLIO',
        image: peterPaigeImage,
        kicker: 'Freelance — Peter Paige',
        headline: 'Built a press-facing portfolio site for a TV writer, director, and showrunner',
        outcome:
            'Vue 3 site profiling a television creator’s work — directing reel, series credits (The Fosters, Good Trouble, Station 19), and a filmography section — giving industry contacts a clean, current landing page.',
        tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions', 'Cloudflare'],
        demoUrl: 'https://peterpaige.tv/',
        repoUrl: 'https://github.com/Morganhtrotter/uncle-peter',
    },
    {
        title: '438-bakes',
        mark: '438 · BAKES',
        image: bakesImage,
        kicker: 'Personal Business — 438 Bakes',
        headline: 'Built an ordering site for a home bakery my partner and I are starting',
        outcome:
            'Vue 3 site for 438 Bakes with a browsable menu (pricing, ingredients, allergens) and an order builder that composes a pre-filled email — a lightweight storefront with no backend to run.',
        tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions'],
        demoUrl: 'https://morganhtrotter.github.io/caitlin/',
        repoUrl: 'https://github.com/Morganhtrotter/caitlin',
    },
    {
        title: 'epstein-ed',
        mark: 'EDU · THERAPY',
        image: epsteinEdImage,
        kicker: 'Freelance — Lisa Epstein',
        headline: 'One of my earliest sites, built for an independent educational therapist',
        outcome:
            'React site outlining an educational therapist’s services, background, and contact info. Built early in my development with Create React App and React Router — still live years later.',
        tags: ['React', 'React Router', 'CSS3'],
        demoUrl: 'https://www.epsteined.com/#/home',
        repoUrl: 'https://github.com/Morganhtrotter/epstein-ed',
    },
]
</script>

<style scoped>
.archive {
    padding-top: clamp(2rem, 5vw, 3rem);
    padding-bottom: clamp(2.5rem, 6vw, 4rem);
}

.archive-head {
    border-top: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    padding-top: 1.5rem;
    margin-bottom: 1.5rem;
}

.archive-head h2 {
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

.archive-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1px;
    background: var(--line);
    border: 1px solid var(--line);
}

.archive-card {
    background: var(--surface);
    padding: 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.archive-card:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    flex-direction: row;
    align-items: stretch;
    gap: 1.75rem;
}

.archive-card:last-child:nth-child(odd) .thumb {
    flex: 0 0 20rem;
    height: auto;
}

.card-body {
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.archive-card:last-child:nth-child(odd) .card-body {
    flex: 1;
    min-width: 0;
}

@media (max-width: 46rem) {
    .archive-card:last-child:nth-child(odd) {
        flex-direction: column;
    }

    .archive-card:last-child:nth-child(odd) .thumb {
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

.archive-card h3 {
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
    .archive-grid {
        grid-template-columns: 1fr;
    }
}
</style>
