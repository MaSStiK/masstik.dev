"use client"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import Header from "@/components/Header/Header"

import useLocale from "@/hooks/useLocale"

import "./styles/not-found.css"

export default function NotFound() {
    const locale = useLocale()

    return (
        <>
            <Header />
    
            <main className="not-found flex-center">
                <div className="window window-shadow not-found__window">
                    <div className="window__header">
                        <span className="font-console text-gray">{`// error.log`}</span>
                    </div>

                    <div className="window__inner not-found__content">
                        <span className="not-found__code font-console text-red">404</span>
                        <h1>{locale.notFound.title}</h1>
                        <p className="fs-small text-gray">{locale.notFound.description}</p>

                        <Link
                            href="/"
                            className="button button--purple default-transition not-found__button"
                        >
                            <ArrowLeft size={16} />
                            {locale.notFound.backToHome}
                        </Link>
                    </div>
                </div>
            </main>
        </>
    )
}