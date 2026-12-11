import { createApp } from 'vue'
// Self-hosted fonts, Latin subset only: Archivo (variable weight) for the text, Newsreader 300
// for the sentence on the first screen
import '@fontsource-variable/archivo/wght.css'
import '@fontsource/newsreader/latin-300.css'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
