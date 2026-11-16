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
            // In the order listed, so the title face is always requested first
            const files = Object.keys(bundle)
            return PRELOAD_FONTS.map((pattern) => files.find((file) => pattern.test(file)))
                .filter(Boolean)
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
