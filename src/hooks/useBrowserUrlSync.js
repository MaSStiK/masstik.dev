import { useEffect, useRef } from "react"

import useActiveProjectSlug from "@/hooks/useActiveProjectSlug"
import useCategoryFilter from "@/hooks/useCategoryFilter"

import scrollToElement from "@/utils/scrollToElement"
import categories from "@/data/categories"
import projectsData from "@/data/projectsData"

// Обновление параметров URL
function setBrowserParams(url, projectSlug, category) {
    const params = url.searchParams

    if (projectSlug) params.set("project", projectSlug)
    else params.delete("project")

    if (!projectSlug && category !== "all") params.set("category", category)
    else params.delete("category")
}

// Синхронизация проекта и категории с URL
export default function useBrowserUrlSync() {
    const [activeProjectSlug, setActiveProjectSlug] = useActiveProjectSlug()
    const [categoryFilter, setCategoryFilter] = useCategoryFilter()

    const previousState = useRef(null)

    useEffect(() => {
        // Получение проекта или категории из URL
        function syncFromUrl() {
            const url = new URL(window.location.href)

            // Обрабатываем только главную страницу
            if (url.pathname !== "/") return

            const slug = url.searchParams.get("project")
            const category = url.searchParams.get("category")

            const project = projectsData.find(item => item.slug === slug)
            const validCategory = category && Object.hasOwn(categories, category)

            // Открытие проекта с приоритетом над категорией
            const projectSlug = project?.slug ?? null

            // Открытие категории из URL
            const filter = project?.type ?? (validCategory ? category : "all")

            setActiveProjectSlug(projectSlug)
            setCategoryFilter(filter)

            // Удаление некорректных параметров
            if (slug !== null || category !== null) {
                setBrowserParams(url, projectSlug, filter)
            }

            // Исправление URL без добавления записи в историю
            if (url.href !== window.location.href) {
                window.history.replaceState(null, "", url)
            }

            return Boolean(project || validCategory)
        }

        // Получение проекта или категории из URL при загрузке страницы
        const hasSelection = syncFromUrl()

        // Прокрутка к браузеру при загрузке страницы
        if (hasSelection && !previousState.current) {
            scrollToElement("projects")
        }

        // Обработка кнопок Назад и Вперёд браузера
        window.addEventListener("popstate", syncFromUrl)

        return () => window.removeEventListener("popstate", syncFromUrl)
    }, [setActiveProjectSlug, setCategoryFilter])

    // Обновление URL при изменении проекта или категории
    useEffect(() => {
        const previous = previousState.current
        previousState.current = { activeProjectSlug, categoryFilter }

        // Проверка изменения состояния
        if (!previous) return

        const categoryChanged = previous.categoryFilter !== categoryFilter
        if (!categoryChanged && previous.activeProjectSlug === activeProjectSlug) return

        const url = new URL(window.location.href)
        if (url.pathname !== "/") return

        setBrowserParams(url, activeProjectSlug, categoryFilter)

        // Не создаём повторную запись при переходе по истории
        if (url.href === window.location.href) return

        // Добавление новой записи в историю браузера
        window.history.pushState(null, "", url)

        // Прокрутка при смене категории
        if (!activeProjectSlug && categoryChanged) {
            scrollToElement("projects")
        }
    }, [activeProjectSlug, categoryFilter])
}