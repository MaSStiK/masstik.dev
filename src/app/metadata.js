import { Balsamiq_Sans, Comfortaa } from "next/font/google"

// Основной шрифт
export const comfortaa = Comfortaa({
    subsets: ["latin", "cyrillic"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-comfortaa",
    display: "swap"
})

// Второстепенный шрифт для заголовков
export const balsamiqSans = Balsamiq_Sans({
    subsets: ["latin", "cyrillic"],
    variable: "--font-balsamiq",
    weight: ["400", "700"],
    display: "swap"
})

const THEME_COLOR = "#2d2a2e"

export const _metadata = {
    en: {
        title: "MaSStiK.dev - Frontend Developer",
        description: "Personal portfolio of MaSStiK. Explore my projects, skills, and experience in web development."
    },
    ru: {
        title: "MaSStiK.dev - Фронтенд-разработчик",
        description: "Личное портфолио MaSStiK. Мои проекты, навыки и опыт в веб-разработке."
    },
    fr: {
        title: "MaSStiK.dev - Développeur frontend",
        description: "Portfolio personnel de MaSStiK. Découvrez mes projets, mes compétences et mon expérience en développement web."
    }
}

export const _viewport = {
    themeColor: THEME_COLOR
}