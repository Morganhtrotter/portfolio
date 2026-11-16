import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Preload the faces on the first screen (the title, and the menu's two weights), so none of it
// first appears in a fallback font. Their file names are hashed, so they're found in the bundle.
const PRELOAD_FONTS = [
    /big-shoulders-display-latin-900-normal-.*\.woff2$/,
    /nanum-gothic-latin-700-normal-.*\.woff2$/,
    /nanum-gothic-latin-800-normal-.*\.woff2$/,
]

const preloadFonts = {
    name: 'preload-fonts',
    transformIndexHtml: {
        order: 'post',
        handler(html, { bundle }) {
            if (!bundle) return html // dev server: nothing is bundled
            return Object.keys(bundle)
                .filter((file) => PRELOAD_FONTS.some((pattern) => pattern.test(file)))
                .map((file) => ({
                    tag: 'link',
                    attrs: {
                        rel: 'preload',
                        href: `/${file}`,
                        as: 'font',
                        type: 'font/woff2',
                        crossorigin: '',
                    },
                    injectTo: 'head',
                }))
        },
    },
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), preloadFonts],
    base: '/',
})
