import { cookies, headers } from "next/headers"
import {
    comfortaa,
    balsamiqSans,
    _viewport,
    _metadata
} from "./metadata"

import JotaiProvider from "@/components/JotaiProvider"
import { getInitialLanguage, BASE_LANGUAGE } from "@/utils/InitialLanguage"
import getProjects from "@/utils/getProjects"

import "@/app/styles/style.css"

export const viewport = _viewport

async function getLanguage() {
    const cookieStore = await cookies()
    const headersList = await headers()

    // Получаем ранее выбранный язык
    const savedLanguage = cookieStore.get("language")?.value

    // Получаем язык браузера при первом посещении
    const acceptLanguage = headersList.get("accept-language")

    return getInitialLanguage(savedLanguage, acceptLanguage)
}

// Генерация метаданных на выбранном языке
export async function generateMetadata() {
    const language = await getLanguage()
    const metadata = _metadata[language] ?? _metadata[BASE_LANGUAGE]

    return {
        ...metadata,

        // Иконки сайта
        icons: {
            icon: [
                {
                    url: "/favicon.ico",
                    type: "image/x-icon"
                },
                {
                    url: "/icon.svg",
                    type: "image/svg+xml",
                    sizes: "any"
                }
            ],
            apple: {
                url: "/apple-icon.png",
                sizes: "180x180",
                type: "image/png"
            }
        }
    }
}

export default async function RootLayout({ children }) {
    const language = await getLanguage()
    const projects = await getProjects()

    return (
        <html
            lang={language}
            className={`${comfortaa.variable} ${balsamiqSans.variable}`}
        >
            <body>
                <JotaiProvider language={language} projects={projects}>
                    {children}
                </JotaiProvider>
            </body>
        </html>
    )
}