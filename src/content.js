// Every piece of copy, every link and every project on the site lives here.
// Components only lay it out, so a content change is a one-file change.
// Screenshots are WebP, at most 2400px wide: enough to fill the modal at 2x.
import kLineImage from './assets/K_Line_Inbound.webp'
import climateImage from './assets/climate-change-world-map.webp'
import co2Image from './assets/CO2_visual.webp'
import peterPaigeImage from './assets/peter-paige-screenshot.webp'
import bakesImage from './assets/438-bakes-screenshot.webp'
import epsteinEdImage from './assets/epstein-ed-screenshot.webp'

const resume = '/resume.pdf'

// The menu on the first screen: short section headers, plus labels for the items that aren't a
// project, a skill group or a job. Every other item is labelled from its own content below.
export const menu = {
    work: 'Work',
    archive: 'Archive',
    about: 'About',
    contact: 'Contact',
    intro: 'Intro',
    aboutMe: 'About me',
    getInTouch: 'Get in touch',
    resume: { label: 'Résumé ↓', href: resume },
}

// The first screen. The title is in parts, each a list of lines; it is set in capitals by CSS.
export const home = {
    title: [
        ['Front-End', 'Web Developer &'],
        ['Rapid', 'Experimentation', 'Programmer'],
    ],
    side: 'Morgan Trotter — San Francisco, CA',
}

// What used to be the hero, now the first item under About.
// The '#work' and '#contact' buttons open the first project and Get in touch.
export const intro = {
    eyebrow: 'Available for select freelance & full-time roles',
    role: 'Front-End Engineer & Rapid Experimentation Programmer',
    proof: '5+ years shipping production UI for Williams Sonoma, where I build and ship A/B tests through Adobe Target with analytics, creative, brand, engineering, and merchant teams, plus a 9-month stint building D3.js transit-data pipelines at Turner Engineering, turning raw signal and GPS data into interfaces people can actually read.',
    ctas: [
        { label: 'View work →', href: '#work', kind: 'primary' },
        { label: 'Get in touch', href: '#contact', kind: 'secondary' },
        { label: 'Résumé ↓', href: resume, kind: 'ghost', external: true },
    ],
    stats: [
        { label: 'Years in production FE', value: '5+' },
        { label: 'D3.js data pipelines shipped', value: '2' },
        { label: 'Based', value: 'SF' },
    ],
    credibility: [
        { label: 'Now', value: 'Williams Sonoma, Front-End Web Developer' },
        { label: 'Prior', value: 'Turner Engineering, Front-End & Data Eng.' },
        { label: 'Stack', value: 'JavaScript · D3.js · CSS · Vue 3' },
        { label: 'Based', value: 'San Francisco, CA' },
    ],
}

export const work = {
    id: 'work',
    heading: 'Featured work',
    projects: [
        {
            title: 'k-line',
            mark: 'K-LINE · SFMTA',
            image: kLineImage,
            kicker: 'Freelance — Turner Engineering',
            headline: 'Cut manual signal-timing review to a visual delay map',
            outcome:
                'D3.js visualization of SFMTA K-Line vehicle movement, built from a historical snapshot of 511.org data, surfacing where inbound trains lose the most time at intersections.',
            tags: ['Vue 3', 'React', 'D3.js', 'Node.js', 'GitHub Actions'],
            demoUrl: 'https://mtrotterte.github.io/line-graph-sfmta/',
            repoUrl: 'https://github.com/MtrotterTE/line-graph-sfmta',
        },
        {
            title: 'climate-change',
            mark: 'GHG · WORLD MAP',
            image: climateImage,
            kicker: 'Personal Project',
            headline: 'Built a multi-dataset toolkit for understanding global warming',
            outcome:
                'Climate change is widely acknowledged, but its scale and distribution are harder to grasp. This site brings together multiple datasets, chart types, and interactive figures to help viewers build a clearer, more concrete understanding of global warming and its impacts.',
            tags: ['D3.js', 'GeoJSON', 'SVG'],
            demoUrl: 'https://morganhtrotter.github.io/climate-change/',
            repoUrl: 'https://github.com/Morganhtrotter/climate-change',
        },
    ],
}

export const capabilities = {
    heading: 'Capabilities',
    intro: "Grouped by what it's for, not how it sounds on a resume.",
    groups: [
        {
            label: 'Frontend',
            skills: [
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
        },
        {
            label: 'Data Visualization',
            skills: ['D3.js', 'SVG', 'Algorithmic Data Binding', 'Time-Series Filtering'],
        },
        {
            label: 'Tooling & Workflow',
            skills: [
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
        },
    ],
}

export const about = {
    heading: 'About',
    paragraphs: [
        "I'm a front-end developer based in San Francisco, working at the intersection of production UI and data visualization — I like the problems that only show up once real data hits a real interface.",
        "Outside of work I'm usually playing baseball, cooking, or out with my dog, Moose.",
    ],
    experience: [
        {
            company: 'Williams Sonoma',
            inWork: true, // listed under Work in the menu, ahead of the projects
            title: 'Front-End Developer',
            dates: 'Apr 2021 — Present',
            roles: [
                {
                    title: 'Rapid Experimentation Team',
                    dates: 'May 2026 — Present',
                    summary:
                        'Build and ship A/B tests via Adobe Target across a multi-brand e-commerce platform, partnering with analytics, creative, brand, engineering, and merchant teams.',
                },
                {
                    title: 'Brand Front End Developer',
                    dates: 'Apr 2021 — Present',
                    summary:
                        'Scalable CSS and vanilla JS across a multi-brand e-commerce platform, working daily with design, product, and back-end engineering.',
                },
            ],
        },
        {
            company: 'Turner Engineering',
            title: 'Front-End Developer & Data Engineer',
            dates: 'Apr 2025 — Dec 2025',
            summary:
                'Vue 3 + D3.js applications modeling time savings from signal-synchronization; built the 511.org polling pipeline and GitHub Actions CI/CD behind it.',
        },
    ],
}

export const archive = {
    id: 'archive',
    heading: 'Archive',
    projects: [
        {
            title: 'co2',
            mark: 'CO2 · UCSC',
            image: co2Image,
            kicker: 'UCSC Capstone',
            headline: 'Made 50 years of global CO2 data explorable in one view',
            outcome:
                'Built as I was learning D3.js for this capstone course. This bubble-chart dashboard over Global Carbon Atlas data supports year-over-year comparison, with color-coded emission deltas by country and continent.',
            tags: ['D3.js', 'Express', 'SVG'],
            demoUrl: 'https://morganhtrotter.github.io/co2page/',
            repoUrl: 'https://github.com/Morganhtrotter/co2page',
        },
        {
            title: 'peter-paige',
            mark: 'TV · PORTFOLIO',
            image: peterPaigeImage,
            kicker: 'Freelance — Peter Paige',
            headline:
                'Built a press-facing portfolio site for a TV writer, director, and showrunner',
            outcome:
                'Vue 3 site profiling a television creator’s work — directing reel, series credits (The Fosters, Good Trouble, Station 19), and a filmography section — giving industry contacts a clean, current landing page.',
            tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions', 'Cloudflare'],
            demoUrl: 'https://peterpaige.tv/',
            repoUrl: 'https://github.com/Morganhtrotter/uncle-peter',
        },
        {
            title: '438-bakes',
            mark: '438 · BAKES',
            image: bakesImage,
            kicker: 'Personal Business — 438 Bakes',
            headline: 'Built an ordering site for a home bakery my partner and I are starting',
            outcome:
                'Vue 3 site for 438 Bakes with a browsable menu (pricing, ingredients, allergens) and an order builder that composes a pre-filled email — a lightweight storefront with no backend to run.',
            tags: ['Vue 3', 'Vite', 'CSS3', 'GitHub Actions'],
            demoUrl: 'https://morganhtrotter.github.io/caitlin/',
            repoUrl: 'https://github.com/Morganhtrotter/caitlin',
        },
        {
            title: 'epstein-ed',
            mark: 'EDU · THERAPY',
            image: epsteinEdImage,
            kicker: 'Freelance — Lisa Epstein',
            headline: 'One of my earliest sites, built for an independent educational therapist',
            outcome:
                'React site outlining an educational therapist’s services, background, and contact info. Built early in my development with Create React App and React Router — still live years later.',
            tags: ['React', 'React Router', 'CSS3'],
            demoUrl: 'https://www.epsteined.com/#/home',
            repoUrl: 'https://github.com/Morganhtrotter/epstein-ed',
        },
    ],
}

export const contact = {
    heading: 'Contact',
    intro: 'Open to freelance, contract, and full-time front-end roles — especially ones involving data.',
    email: 'morganhtrotter@gmail.com',
    links: [
        { label: '(415) 827-5549', href: 'tel:+14158275549' },
        {
            label: 'LinkedIn',
            href: 'https://www.linkedin.com/in/morgan-trotter-15704216a/',
            external: true,
        },
        { label: 'GitHub', href: 'https://github.com/Morganhtrotter', external: true },
    ],
    footer: ['Morgan Trotter — San Francisco, CA', 'Vue 3 + Vite'],
}
