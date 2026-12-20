import projectDescriptions from "@/locales/projectDescriptions"
import { LANGUAGES, BASE_LANGUAGE } from "@/utils/InitialLanguage"

const projectsData = [
    {
        slug: "punkt-b",
        githubRepo: "punkt-b",
        extension: "html",
        type: "commercial",
        status: "completed",
        role: "Frontend",
        stack: ["Vanilla JS", "jQuery", "Moment.js"]
    },
    {
        slug: "preparation-for-exams",
        githubRepo: "preparation-for-exams",
        extension: "html",
        type: "commercial",
        status: "archived",
        role: "Frontend",
        stack: ["Vanilla JS", "jQuery", "IMask.js"]
    },
    {
        slug: "hedgehog-rp",
        githubRepo: "hedgehog-rp-legacy",
        extension: "jsx",
        type: "personal",
        status: "completed",
        role: "Fullstack",
        stack: ["React", "Vite"]
    },
    {
        slug: "map.hedgehog-rp",
        githubRepo: "map.hedgehog-rp",
        extension: "jsx",
        type: "personal",
        status: "completed",
        role: "Frontend",
        stack: ["React"]
    },
    {
        slug: "tv.hedgehog-rp",
        githubRepo: "tv.hedgehog-rp",
        extension: "jsx",
        type: "personal",
        status: "completed",
        role: "Fullstack",
        stack: ["Next.js", "clsx", "Tippy.js", "Moment.js"]
    },
    {
        slug: "red-chat",
        githubRepo: "red-chat",
        extension: "jsx",
        type: "personal",
        status: "paused",
        role: "Fullstack",
        stack: ["Next.js", "Jotai", "MongoDB", "Mongoose"]
    },
    {
        slug: "skills-testing",
        githubRepo: "skills-testing-public",
        extension: "html",
        type: "educational",
        status: "completed",
        role: "Frontend",
        stack: ["Vanilla JS", "jQuery", "IMask.js", "Figma"]
    },
    {
        slug: "fortune-wheel",
        githubRepo: "fortune-wheel-public",
        extension: "html",
        type: "educational",
        status: "completed",
        role: "Frontend",
        stack: ["Vanilla JS", "jQuery", "IMask.js", "Figma"]
    },
    {
        slug: "rocket-business",
        githubRepo: "rocket-business",
        extension: "html",
        type: "test",
        status: "completed",
        role: "Frontend",
        stack: ["Vanilla JS", "Figma"]
    }
]

// Добавление изображений и локализации проектов
projectsData.forEach(project => {
    const { title, description } = projectDescriptions[project.slug] ?? {}

    project.preview = `/projects/${project.slug}/preview.png`
    project.favicon = `/projects/${project.slug}/favicon.png`

    project.title = {}
    project.description = {}

    // Используем базовый язык при отсутствии перевода
    LANGUAGES.forEach(language => {
        project.title[language] = title?.[language] ?? title?.[BASE_LANGUAGE] ?? project.slug
        project.description[language] = description?.[language] ?? description?.[BASE_LANGUAGE] ?? ""
    })
})

export default projectsData