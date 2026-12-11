import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Preload what the first screen needs: its two font faces and the resting photo behind the
// sentence, so neither the type nor the photo waits for the JavaScript. Their file names are
// hashed, so they're found in the bundle.
const PRELOAD_FONTS = [
    /archivo-latin-wght-normal-.*\.woff2$/,
    /newsreader-latin-300-normal-.*\.woff2$/,
]
const REST_PHOTO = (w) => new RegExp(`photos/panel-${w}-.*\\.webp$|^assets/panel-${w}-.*\\.webp$`)

const preload = {
    name: 'preload-first-screen',
    transformIndexHtml: {
        order: 'post',
        handler(html, { bundle }) {
            if (!bundle) return html // dev server: nothing is bundled
            const files = Object.keys(bundle)
            const find = (pattern) => files.find((file) => pattern.test(file))
            const fonts = PRELOAD_FONTS.map(find)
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
            const [small, large] = [960, 1800].map((w) => find(REST_PHOTO(w)))
            const photo = small &&
                large && {
                    tag: 'link',
                    attrs: {
                        rel: 'preload',
                        as: 'image',
                        href: `/${small}`,
                        imagesrcset: `/${small} 960w, /${large} 1800w`,
                        imagesizes: '100vw',
                        fetchpriority: 'high',
                    },
                    injectTo: 'head',
                }
            return [...fonts, photo].filter(Boolean)
        },
    },
}

// https://vite.dev/config/
export default defineConfig({
    plugins: [vue(), preload],
    base: '/',
})
