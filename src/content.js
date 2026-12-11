// Every piece of copy, every link, every project and every photo on the site lives here.
// Components only lay it out, so a content change is a one-file change.
import kLineImage from './assets/K_Line_Inbound.webp'
import climateImage from './assets/climate-change-world-map.webp'
import co2Image from './assets/CO2_visual.webp'
import peterPaigeImage from './assets/peter-paige-screenshot.webp'
import bakesImage from './assets/438-bakes-screenshot.webp'
import epsteinEdImage from './assets/epstein-ed-screenshot.webp'

const resume = '/resume.pdf'
const email = 'morganhtrotter@gmail.com'
const github = 'https://github.com/Morganhtrotter'
const linkedIn = 'https://www.linkedin.com/in/morgan-trotter-15704216a/'
const demo = 'https://morganhtrotter.github.io/'

// The header strip on the first screen
export const site = {
    name: 'Morgan Trotter',
    role: 'Front-end engineer',
    city: 'San Francisco, CA',
    nav: [
        { label: 'Email', href: `mailto:${email}` },
        { label: 'GitHub', href: github },
        { label: 'Résumé', href: resume },
    ],
}

// Photos are from Unsplash (Unsplash License), saved as WebP in assets/photos at two widths:
// <key>-960.webp and <key>-1800.webp. The first screen's resting photo is greyscale.
const files = import.meta.glob('./assets/photos/*.webp', { eager: true, import: 'default' })
const photo = (key, by, subject) => ({
    key,
    by,
    subject,
    src: files[`./assets/photos/${key}-960.webp`],
    srcset: [960, 1800].map((w) => `${files[`./assets/photos/${key}-${w}.webp`]} ${w}w`).join(),
})
export const photos = {
    panel: photo('panel', 'Frantisek Duris', 'Control room'),
    kitchen: photo('kitchen', 'Margo Evardson', 'Hanging cookware'),
    chef: photo('chef', 'Johnathan Macedo', 'Chef on the line'),
    tracks: photo('tracks', 'David Hellmann', 'Rail junction: one route in, many out'),
    orange: photo('orange', 'Dohyuk You', 'Interchange, light trails'),
    traffic: photo('traffic', 'Adam Borkowski', 'Tram at night'),
    wildfire: photo('wildfire', 'Greg Webber', 'Wildfire'),
    smoke: photo('smoke', 'chris robert', 'Smokestack'),
    ink: photo('ink', 'Ximena Balderas', 'Open paint pots'),
    film: photo('film', 'Jakob Owens', 'Film set'),
    bakery: photo('bakery', 'Mink Mingle', 'Tray of pastries'),
    pencils: photo('pencils', 'Pierre Bamin', 'Coloured pencils'),
    sf: photo('sf', 'Photoholgic', 'San Francisco'),
    lombard: photo('lombard', 'Pedro Lastra', 'San Francisco hillside'),
    ball: photo('ball', 'Jimmy Conover', 'Baseball crowd'),
    shibuya: photo('shibuya', 'Sarmat Batagov', 'Crossing at night'),
}

// The first screen: one sentence over the resting photo. Each linked word names a section; hovering
// it brings up that section's photo, and clicking it opens the section.
export const home = {
    photo: photos.panel,
    sentence: [
        'I run ',
        { section: 'exp', text: 'experiments' },
        ' on Williams Sonoma’s storefronts, give ',
        { section: 'data', text: 'data' },
        ' a shape, and ',
        { section: 'design', text: 'design' },
        ' sites end to end, from ',
        { section: 'about', text: 'San Francisco' },
        '.',
    ],
}

const project = (p) => ({
    ...p,
    links: [
        { label: 'View project ↗', href: p.demo },
        { label: 'GitHub ↗', href: p.repo },
    ],
})

// The sections, in the sentence's order. Each opens as its own screen: a photo on the left,
// every item on the right. dark/light is the section's colour pair, used for the highlighted item.
// Item fields: title, sub (the line under it), and then whichever apply: kicker, head, body, more,
// facts, skills, tags, links, and shot (a screenshot shown over the photo).
export const sections = [
    {
        id: 'exp',
        label: 'Experimentation',
        line: 'I build and ship the A/B tests behind Williams Sonoma’s storefronts.',
        photo: photos.kitchen,
        dark: '#0b1a5c',
        light: '#ff5a1f',
        items: [
            {
                title: 'Williams Sonoma',
                sub: 'Rapid Experimentation Team · May 2026 — Present',
                kicker: 'Front-End Developer · Apr 2021 — Present',
                photo: photos.kitchen,
                body: 'Build and ship A/B tests via Adobe Target across a multi-brand e-commerce platform, partnering with analytics, creative, brand, engineering, and merchant teams.',
                tags: ['Adobe Target', 'A/B Tests', 'Rapid Experimentation', 'JavaScript (ES6+)'],
            },
            {
                title: 'Williams Sonoma',
                sub: 'Brand Front End Developer · Apr 2021 — Present',
                kicker: 'Front-End Developer · Apr 2021 — Present',
                photo: photos.chef,
                body: 'Scalable CSS and vanilla JS across a multi-brand e-commerce platform, working daily with design, product, and back-end engineering.',
                tags: ['CSS3', 'JavaScript (ES6+)', 'Adobe Experience Manager', 'Jenkins'],
            },
            {
                title: 'Turner Engineering',
                sub: 'Front-End Developer & Data Engineer · Apr 2025 — Dec 2025',
                photo: photos.tracks,
                body: 'Vue 3 + D3.js applications modeling time savings from signal-synchronization; built the 511.org polling pipeline and GitHub Actions CI/CD behind it.',
                tags: ['Vue 3', 'D3.js', 'Node.js', 'GitHub Actions CI/CD'],
            },
        ],
    },
    {
        id: 'data',
        label: 'Data visualization',
        line: 'Data, given a shape.',
        photo: photos.orange,
        dark: '#042f36',
        light: '#3de8c6',
        items: [
            project({
                title: 'K Line',
                sub: 'Freelance — Turner Engineering',
                photo: photos.traffic,
                shot: kLineImage,
                head: 'Cut manual signal-timing review to a visual delay map',
                body: 'D3.js visualization of SFMTA K-Line vehicle movement, built from a historical snapshot of 511.org data, surfacing where inbound trains lose the most time at intersections.',
                tags: ['Vue 3', 'React', 'D3.js', 'Node.js', 'GitHub Actions'],
                demo: 'https://mtrotterte.github.io/line-graph-sfmta/',
                repo: 'https://github.com/MtrotterTE/line-graph-sfmta',
            }),
            project({
                title: 'Greenhouse gas',
                sub: 'Personal Project',
                photo: photos.wildfire,
                shot: climateImage,
                head: 'Built a multi-dataset toolkit for understanding global warming',
                body: 'Climate change is widely acknowledged, but its scale and distribution are harder to grasp. This site brings together multiple datasets, chart types, and interactive figures to help viewers build a clearer, more concrete understanding of global warming and its impacts.',
                tags: ['D3.js', 'GeoJSON', 'SVG'],
                demo: `${demo}climate-change/`,
                repo: `${github}/climate-change`,
            }),
            project({
                title: 'CO₂',
                sub: 'UCSC Capstone',
                photo: photos.smoke,
                shot: co2Image,
                head: 'Made 50 years of global CO2 data explorable in one view',
                body: 'Built as I was learning D3.js for this capstone course. This bubble-chart dashboard over Global Carbon Atlas data supports year-over-year comparison, with color-coded emission deltas by country and continent.',
                tags: ['D3.js', 'Express', 'SVG'],
                demo: `${demo}co2page/`,
                repo: `${github}/co2page`,
            }),
        ],
    },
    {
        id: 'design',
        label: 'Design',
        line: 'Designed and built end to end.',
        photo: photos.ink,
        dark: '#2b0b40',
        light: '#ff73b9',
        items: [
            project({
                title: 'Peter Paige',
                sub: 'Freelance — Peter Paige',
                photo: photos.film,
                shot: peterPaigeImage,
                head: 'Built a press-facing portfolio site for a TV writer, director, and showrunner',
                body: 'Vue 3 site profiling a television creator’s work — directing reel, series credits (The Fosters, Good Trouble, Station 19), and a filmography section — giving industry contacts a clean, current landing page.',
                tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions', 'Cloudflare'],
                demo: 'https://peterpaige.tv/',
                repo: `${github}/uncle-peter`,
            }),
            project({
                title: '438 Bakes',
                sub: 'Personal Business — 438 Bakes',
                photo: photos.bakery,
                shot: bakesImage,
                head: 'Built an ordering site for a home bakery my partner and I are starting',
                body: 'Vue 3 site for 438 Bakes with a browsable menu (pricing, ingredients, allergens) and an order builder that composes a pre-filled email — a lightweight storefront with no backend to run.',
                tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions'],
                demo: `${demo}caitlin/`,
                repo: `${github}/caitlin`,
            }),
            project({
                title: 'Epstein Ed',
                sub: 'Freelance — Lisa Epstein',
                photo: photos.pencils,
                shot: epsteinEdImage,
                head: 'One of my earliest sites, built for an independent educational therapist',
                body: 'React site outlining an educational therapist’s services, background, and contact info. Built early in my development with Create React App and React Router — still live years later.',
                tags: ['React', 'React Router', 'CSS3'],
                demo: 'https://www.epsteined.com/#/home',
                repo: `${github}/epstein-ed`,
            }),
        ],
    },
    {
        id: 'about',
        label: 'About & contact',
        line: 'Front-end engineer in San Francisco.',
        photo: photos.lombard,
        dark: '#1d1a04',
        light: '#ffd23f',
        items: [
            {
                title: 'Intro',
                sub: 'Available for select freelance & full-time roles',
                photo: photos.sf,
                head: 'Front-End Engineer & Rapid Experimentation Programmer',
                body: '5+ years shipping production UI for Williams Sonoma, where I build and ship A/B tests through Adobe Target with analytics, creative, brand, engineering, and merchant teams, plus a 9-month stint building D3.js transit-data pipelines at Turner Engineering, turning raw signal and GPS data into interfaces people can actually read.',
                facts: [
                    ['Years in production FE', '5+'],
                    ['D3.js data pipelines shipped', '2'],
                    ['Now', 'Williams Sonoma, Front-End Web Developer'],
                    ['Prior', 'Turner Engineering, Front-End & Data Eng.'],
                    ['Stack', 'JavaScript · D3.js · CSS · Vue 3'],
                    ['Based', 'San Francisco, CA'],
                ],
                links: [{ label: 'Résumé ↓', href: resume }],
            },
            {
                title: 'About me',
                sub: 'San Francisco',
                photo: photos.ball,
                body: 'I’m a front-end developer based in San Francisco, working at the intersection of production UI and data visualization — I like the problems that only show up once real data hits a real interface.',
                more: 'Outside of work I’m usually playing baseball, cooking, or out with my dog, Moose.',
            },
            {
                title: 'Capabilities',
                sub: 'Skills',
                photo: photos.shibuya,
                body: 'Grouped by what it’s for, not how it sounds on a resume.',
                skills: [
                    [
                        'Frontend',
                        [
                            'JavaScript (ES6+)',
                            'Vue 3',
                            'CSS3',
                            'React',
                            'HTML5',
                            'Rapid Experimentation',
                            'A/B Tests',
                            'Tailwind CSS',
                            'Design System',
                            'Responsive & Accessible UI',
                        ],
                    ],
                    [
                        'Data Visualization',
                        ['D3.js', 'SVG', 'Algorithmic Data Binding', 'Time-Series Filtering'],
                    ],
                    [
                        'Tooling & Workflow',
                        [
                            'Vite',
                            'Webpack',
                            'Node.js',
                            'Git & GitHub',
                            'ESLint',
                            'Prettier',
                            'Custom BASH Scripts',
                            'Adobe Target',
                            'Adobe Experience Manager',
                            'Jenkins',
                            'GitHub Actions CI/CD',
                            'Cloudflare',
                        ],
                    ],
                ],
            },
            {
                title: 'Get in touch',
                sub: email,
                photo: photos.lombard,
                body: 'Open to freelance, contract, and full-time front-end roles — especially ones involving data.',
                links: [
                    { label: email, href: `mailto:${email}` },
                    { label: '(415) 827-5549', href: 'tel:+14158275549' },
                    { label: 'LinkedIn ↗', href: linkedIn },
                    { label: 'GitHub ↗', href: github },
                    { label: 'Résumé ↓', href: resume },
                ],
            },
        ],
    },
]
