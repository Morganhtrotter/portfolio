<template>
    <section id="about" class="section about">
        <div class="about-head">
            <h2>{{ about.heading }}</h2>
        </div>

        <div class="about-body">
            <div class="copy">
                <p v-for="paragraph in about.paragraphs" :key="paragraph">
                    {{ paragraph }}
                </p>
            </div>

            <ul class="experience">
                <li v-for="job in about.experience" :key="job.company">
                    <div class="dates">
                        {{ job.dates }}
                    </div>
                    <div class="role-line">
                        <span class="company">{{ job.company }}</span>
                        <span class="title">{{ job.title }}</span>
                    </div>
                    <p v-if="job.summary" class="summary">
                        {{ job.summary }}
                    </p>
                    <ul v-if="job.roles" class="sub-roles">
                        <li v-for="role in job.roles" :key="role.title">
                            <div class="sub-role-line">
                                <span class="sub-title">{{ role.title }}</span>
                                <span class="sub-dates">{{ role.dates }}</span>
                            </div>
                            <p class="summary">
                                {{ role.summary }}
                            </p>
                        </li>
                    </ul>
                </li>
            </ul>
        </div>
    </section>
</template>

<script setup>
import { about } from '../content'
</script>

<style scoped>
.about {
    padding-top: clamp(2rem, 5vw, 3rem);
    padding-bottom: clamp(2.5rem, 6vw, 4rem);
}

.about-head {
    border-top: 1px solid var(--line);
    padding-top: 1.5rem;
    margin-bottom: 2rem;
}

.about-head h2 {
    font-weight: 700;
    font-size: clamp(1.4rem, 3vw, 1.9rem);
}

.about-body {
    display: grid;
    grid-template-columns: minmax(0, 22rem) minmax(0, 1fr);
    gap: 3rem;
}

.copy {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    font-family: var(--font-body);
    font-size: 1rem;
    color: var(--ink);
}

.copy p {
    margin: 0;
}

.experience {
    list-style: none;
    margin: 0;
    padding: 0;
    border-top: 1px solid var(--line);
}

.experience li {
    padding: 1.25rem 0;
    border-bottom: 1px solid var(--line);
}

.dates {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
    margin-bottom: 0.4rem;
}

.role-line {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem;
    margin-bottom: 0.4rem;
}

.company {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.05rem;
    color: var(--ink);
}

.title {
    font-family: var(--font-body);
    font-size: 0.88rem;
    color: var(--muted);
}

.summary {
    font-family: var(--font-body);
    font-size: 0.92rem;
    color: var(--muted);
    max-width: 60ch;
    margin: 0;
}

.sub-roles {
    list-style: none;
    margin: 0.9rem 0 0;
    padding: 0 0 0 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
}

.sub-roles li {
    position: relative;
    padding-left: 1rem;
}

.sub-roles li::before {
    content: '–';
    position: absolute;
    left: 0;
    color: var(--muted);
}

.sub-roles li:last-child {
    border-bottom: none;
}

.sub-role-line {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.5rem;
    margin-bottom: 0.35rem;
}

.sub-dates {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    color: var(--muted);
}

.sub-title {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 0.92rem;
    color: var(--ink);
}

@media (max-width: 46rem) {
    .about-body {
        grid-template-columns: 1fr;
        gap: 1.5rem;
    }
}
</style>
