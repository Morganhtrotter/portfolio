<script setup>
import NavBar from './components/NavBar.vue'
import Home from './components/Home.vue'
import Intro from './components/Intro.vue'
import ProjectGrid from './components/ProjectGrid.vue'
import Capabilities from './components/Capabilities.vue'
import About from './components/About.vue'
import Contact from './components/Contact.vue'
import { work, archive } from './content'
</script>

<template>
    <NavBar />
    <main>
        <Home />
        <Intro />
        <ProjectGrid :section="work" />
        <Capabilities />
        <About />
        <ProjectGrid :section="archive" />
        <Contact />
    </main>
</template>
