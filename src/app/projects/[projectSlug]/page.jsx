import { notFound } from "next/navigation"
import Header from "@/components/Header/Header"
import SeoTitle from "@/components/Seo/SeoTitle"
import Footer from "@/components/Footer/Footer"
import Project from "@/components/Project/Project"

import projectsData from "@/data/projectsData"

import "@/components/Browser/Browser.css"
import "./page.css"

export default async function ProjectPage({ params }) {
    const { projectSlug } = await params

    // Проверка существования проекта
    const projectExists = projectsData.some(project =>
        project.slug === projectSlug
    )

    if (!projectExists) notFound()

    return (
        <>
            <Header />
            <SeoTitle />
            
            <main id="page-top">
                <div className="project__page">
                    <Project projectSlug={projectSlug} />
                </div>
            </main>
            <Footer />
        </>
    )
}