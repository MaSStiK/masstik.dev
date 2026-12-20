import { useAtomValue } from "jotai"

import { projectsAtom } from "@/store/projectsAtom"
import useLanguage from "@/hooks/useLanguage"

export default function useProjects() {
    const projects = useAtomValue(projectsAtom)
    const language = useLanguage()

    // Получение проектов на текущем языке
    return projects.map(project => ({
        ...project,
        title: project.title[language],
        description: project.description[language]
    }))
}