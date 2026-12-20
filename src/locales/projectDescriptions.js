import { LANGUAGES } from "@/utils/InitialLanguage"

const projectDescriptions = {
    "punkt-b": {
        title: {
            en: "Punkt B - Consultant Dashboard",
            ru: "Пункт Б - Личный кабинет",
            fr: "Punkt B - Espace consultant"
        },
        description: {
            en: "Commercial project for the international online career guidance school Punkt B.",
            ru: "Коммерческий проект для международной онлайн-школы выбора профессии «Пункт Б».",
            fr: "Projet commercial pour l'école internationale d'orientation professionnelle en ligne Punkt B."
        }
    },
    "preparation-for-exams": {
        title: {
            en: "Preparation For Exams",
            ru: "Подготовка к экзаменам",
            fr: "Préparation aux examens"
        },
        description: {
            en: "Commercial landing page for a private social studies tutor.",
            ru: "Коммерческий проект лендинга для частного преподавателя обществознания.",
            fr: "Projet commercial de page de présentation pour un professeur particulier de sciences sociales."
        }
    },
    "hedgehog-rp": {
        title: sharedTitle("Hedgehog RP"),
        description: {
            en: "Social platform for a political role-playing game.",
            ru: "Социальная платформа для политической ролевой игры.",
            fr: "Plateforme sociale dédiée à un jeu de rôle politique."
        }
    },
    "map.hedgehog-rp": {
        title: sharedTitle("Hedgehog RP Map"),
        description: {
            en: "Interactive map of the Hedgehog RP world.",
            ru: "Интерактивная карта мира Hedgehog RP.",
            fr: "Carte interactive de l'univers de Hedgehog RP."
        }
    },
    "tv.hedgehog-rp": {
        title: sharedTitle("Hedgehog RP TV"),
        description: {
            en: "Video hosting platform for the Hedgehog RP world.",
            ru: "Видеохостинг для мира Hedgehog RP.",
            fr: "Plateforme d'hébergement de vidéos dédiée à l'univers de Hedgehog RP."
        }
    },
    "red-chat": {
        title: sharedTitle("Red Chat"),
        description: {
            en: "Telegram-style messenger with real-time messaging, user profiles, and chats.",
            ru: "Мессенджер в стиле Telegram с сообщениями в реальном времени, профилями и чатами.",
            fr: "Messagerie inspirée de Telegram avec des messages en temps réel, des profils utilisateurs et des conversations."
        }
    },
    "skills-testing": {
        title: {
            en: "Skills Testing",
            ru: "Тестирование навыков",
            fr: "Test de compétences"
        },
        description: {
            en: "Product management skills assessment based on the ProductStar test.",
            ru: "Тестирование навыков продакт-менеджмента на основе теста ProductStar.",
            fr: "Évaluation des compétences en gestion de produit basée sur le test ProductStar."
        }
    },
    "fortune-wheel": {
        title: {
            en: "Fortune Wheel",
            ru: "Колесо фортуны",
            fr: "Roue de la fortune"
        },
        description: {
            en: "Interactive wheel for randomly distributing gifts among users.",
            ru: "Интерактивное колесо для случайного распределения подарков между пользователями.",
            fr: "Roue interactive permettant de distribuer aléatoirement des cadeaux aux utilisateurs."
        }
    },
    "rocket-business": {
        title: sharedTitle("Rocket Business"),
        description: {
            en: "Test assignment from Rocket Business.",
            ru: "Тестовое задание от Rocket Business.",
            fr: "Exercice de test proposé par Rocket Business."
        }
    }
}

// Единое название проекта для всех языков
function sharedTitle(title) {
    return Object.fromEntries(
        LANGUAGES.map(language => [language, title])
    )
}

export default projectDescriptions