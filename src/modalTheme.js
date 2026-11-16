// Each item opens in its own colour. Text is ink or a light cream, whichever reads better against
// it; every pairing here is at least 4.5:1 (WCAG AA for small text).
import { sections } from './sections'

const INK = '#0a0710'
const LIGHT = '#f7f2ea'

// One per item, in menu order. Add a colour when adding an item, or they start to repeat.
const COLOURS = [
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
]

function luminance(hex) {
    const [r, g, b] = [1, 3, 5]
        .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a, b) {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
}

const openable = sections.flatMap((section) => section.items.filter((item) => !item.href))

// { bg, fg, tone }, where tone is 'light' or 'dark' (the background's)
export function colourFor(item) {
    const bg = COLOURS[openable.indexOf(item) % COLOURS.length]
    const inkWins = contrast(bg, INK) >= contrast(bg, LIGHT)
    return { bg, fg: inkWins ? INK : LIGHT, tone: inkWins ? 'light' : 'dark' }
}
