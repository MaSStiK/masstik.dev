// Языки, которые поддерживает сайт
export const LANGUAGES = ["en", "ru", "fr"]

// Язык по умолчанию
export const BASE_LANGUAGE = "en"

// Проверка поддержки языка
export function isSupportedLanguage(language) {
    return LANGUAGES.includes(language)
}

export function getInitialLanguage(savedLanguage, acceptLanguage) {
    // Сначала используем сохранённый язык
    if (isSupportedLanguage(savedLanguage)) {
        return savedLanguage
    }

    // Если сохранённого нет - используем язык браузера
    if (!acceptLanguage) return BASE_LANGUAGE

    const languages = acceptLanguage.toLowerCase().split(",")

    let language = BASE_LANGUAGE
    let bestQuality = 0

    // Поиск поддерживаемого языка с наибольшим приоритетом
    for (const item of languages) {
        const [tag, weight = "1"] = item.trim().split(/\s*;\s*q=/)
        const code = tag.split("-")[0]
        const quality = Number(weight)

        if (
            isSupportedLanguage(code) &&
            quality > bestQuality &&
            quality <= 1
        ) {
            language = code
            bestQuality = quality
        }
    }

    return language
}