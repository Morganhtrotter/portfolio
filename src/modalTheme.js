// Each item opens in its own colour. Text is ink or a light cream, whichever reads better against
// it; every pairing here is at least 4.5:1 (WCAG AA for small text).
import { reactive } from 'vue'
import { sections } from './sections'

const INK = '#0a0710'
const LIGHT = '#f7f2ea'

// Playground: the palettes and image treatments being compared (see ModalOptions.vue).
export const PALETTES = {
    bright: [
        '#ffd23f',
        '#2b50e6',
        '#ff8fc8',
        '#b8f03c',
        '#7cc6ff',
        '#b9a2ff',
        '#3ddc97',
        '#f4ede0',
        '#0aa39a',
        '#6d2e8f',
        '#0a0710',
    ],
    earthy: [
        '#d9a441',
        '#b8b46a',
        '#e6d5b8',
        '#8fa98a',
        '#46586b',
        '#a8573a',
        '#2f3d33',
        '#d8c3e0',
        '#7a4e2d',
        '#b7c4c9',
        '#e3a587',
    ],
    cool: [
        '#1d3a8a',
        '#0f6e6e',
        '#7fd1c7',
        '#c9d8ff',
        '#24272e',
        '#e9f0f2',
        '#4b2a7b',
        '#9ad0ff',
        '#3f7ae0',
        '#1a5c4a',
        '#b6b2ff',
    ],
    neon: [
        '#ff3ea5',
        '#00e0ff',
        '#c8ff00',
        '#7a5cff',
        '#ffe600',
        '#00d084',
        '#ffb3f0',
        '#f2f2f2',
        '#ff00e5',
        '#a6ff4d',
        '#0a0710',
    ],
}

export const theme = reactive({
    open: 'cubes', // 'cubes': the whole screen turns over as cubes; 'card': a centred card fades in
    cubes: 8, // cubes across the screen
    palette: 'bright',
    assign: 'item', // 'item': every item its own colour; 'section': one colour per section
    image: 'framed', // framed | window | fade | bleed
    imageColour: 'duotone', // original | duotone | hover
})

// Playground, dev server only: settings saved in the URL hash by ModalOptions.vue
if (import.meta.env.DEV) {
    try {
        Object.assign(theme, JSON.parse(decodeURIComponent(location.hash.slice(1))))
    } catch {
        // no saved settings
    }
}

function luminance(hex) {
    const [r, g, b] = [1, 3, 5]
        .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

const contrast = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
}

const openable = sections.flatMap((section) => section.items.filter((item) => !item.href))

// { bg, fg, tone }, where tone is 'light' or 'dark' (the background's)
export function colourFor(section, item) {
    const list = PALETTES[theme.palette]
    const n = theme.assign === 'section' ? sections.indexOf(section) : openable.indexOf(item)
    const bg = list[n % list.length]
    const inkWins = contrast(bg, INK) >= contrast(bg, LIGHT)
    return { bg, fg: inkWins ? INK : LIGHT, tone: inkWins ? 'light' : 'dark' }
}

export { contrast }
