<script setup>
import NavBar from './components/NavBar.vue'
import Hero from './components/Hero.vue'
import ProjectGrid from './components/ProjectGrid.vue'
import Capabilities from './components/Capabilities.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'
import { work, archive } from './content'
</script>

<template>
    <NavBar />
    <main>
        <Hero />
        <ProjectGrid :section="work" />
        <Capabilities />
        <About />
        <ProjectGrid :section="archive" />
        <Contact />
    </main>
</template>
