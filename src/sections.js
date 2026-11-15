// The site's structure: each section in the menu and the items under it. An item either opens
// a detail component in the modal, or is a plain link (the résumé).
// Capabilities is hidden for now (see the README TODO); SkillsList.vue is kept for it.
import { menu, work, archive, about, contact } from './content'
import ProjectDetail from './components/ProjectDetail.vue'
import IntroDetail from './components/IntroDetail.vue'
import AboutDetail from './components/AboutDetail.vue'
import JobDetail from './components/JobDetail.vue'
import ContactDetail from './components/ContactDetail.vue'

const projects = (list) =>
    list.map((project) => ({
        key: project.title,
        label: project.mark,
        component: ProjectDetail,
        props: { project },
    }))

const jobs = (list) =>
    list.map((job) => ({
        key: job.company,
        label: job.company,
        component: JobDetail,
        props: { job },
    }))

export const sections = [
    {
        id: 'work',
        label: menu.work,
        heading: work.heading,
        items: [...jobs(about.experience.filter((job) => job.inWork)), ...projects(work.projects)],
    },
    {
        id: 'archive',
        label: menu.archive,
        heading: archive.heading,
        items: projects(archive.projects),
    },
    {
        id: 'about',
        label: menu.about,
        heading: about.heading,
        items: [
            { key: 'intro', label: menu.intro, component: IntroDetail },
            { key: 'about-me', label: menu.aboutMe, component: AboutDetail },
            ...jobs(about.experience.filter((job) => !job.inWork)),
        ],
    },
    {
        id: 'contact',
        label: menu.contact,
        heading: contact.heading,
        items: [
            { key: 'get-in-touch', label: menu.getInTouch, component: ContactDetail },
            { key: 'resume', label: menu.resume.label, href: menu.resume.href },
        ],
    },
]

export const byId = Object.fromEntries(sections.map((section) => [section.id, section]))
