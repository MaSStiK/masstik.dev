"use client"
import useLocale from "@/hooks/useLocale"

export default function SeoTitle() {
    const locale = useLocale()

    return (
        <h1 className="visually-hidden">{locale.seo.title}</h1>
    )
}
