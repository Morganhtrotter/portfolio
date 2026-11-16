import { createApp } from 'vue'
// Self-hosted fonts, Latin subset only: the title face at one weight, the text face at three
// (400 for reading in the modal, 700 for the menu items, 800 for the menu headers)
import '@fontsource/big-shoulders-display/latin-900'
import '@fontsource/nanum-gothic/latin-400'
import '@fontsource/nanum-gothic/latin-700'
import '@fontsource/nanum-gothic/latin-800'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
