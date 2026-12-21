import { _metadata, _viewport } from "./metadata"
import { BASE_LANGUAGE } from "@/utils/InitialLanguage"

// Генерация манифеста сайта
export default function manifest() {
    const metadata = _metadata[BASE_LANGUAGE]

    return {
        id: "/",
        name: metadata.title,
        short_name: "MaSStiK.dev",
        description: metadata.description,
        start_url: "/",
        display: "browser",
        background_color: _viewport.themeColor,
        theme_color: _viewport.themeColor,
        lang: BASE_LANGUAGE,
        icons: [
            {
                src: "/favicon-192x192.png",
                sizes: "192x192",
                type: "image/png"
            },
            {
                src: "/favicon-512x512.png",
                sizes: "512x512",
                type: "image/png"
            }
        ]
    }
}