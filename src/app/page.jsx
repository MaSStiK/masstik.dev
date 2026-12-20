import Header from "@/components/Header/Header"
import Footer from "@/components/Footer/Footer"

import Hero from "@/components/HeroSection/HeroSection"
import Projects from "@/components/ProjectsSection/ProjectsSection"
import Contacts from "@/components/ContactsSection/ContactsSection"

import SeoTitle from "@/components/Seo/SeoTitle"

export default function HomePage() {

    return (
        <>
            <Header />
            <SeoTitle />

            <main id="page-top">
                <Hero />
                <Projects />
                <Contacts />
                <Footer />
            </main>
        </>
    )
}
