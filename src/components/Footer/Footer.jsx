"use client"
import Link from "next/link"
import useLocale from "@/hooks/useLocale"
import scrollToElement from "@/utils/scrollToElement"

import { ArrowUp } from "lucide-react"

import "./Footer.css"

export default function Footer() {
    const locale = useLocale()

    return (
        <footer>
            <div className="flex-row footer__content">
                <div className="flex-col gap-2">
                    <span>MaSStiK.dev</span>
                    <span>
                        <span className="text-gray">{locale.footer.builtWith} </span>
                        <Link
                            href="https://nextjs.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >Next.js</Link>
                    </span>
                    <span className="text-gray">{locale.footer.colorsInspiredBy}</span>
                </div>

                <div className="flex-col gap-2">
                    <button
                        className="flex-center gap-1"
                        onClick={() => scrollToElement("page-top")}
                    >
                        <ArrowUp size={16} color="var(--green)" />
                        <span className="fs-medium text-green">{locale.footer.backToTop}</span>
                    </button>
                    <span>
                        <Link
                            href="https://github.com/MaSStiK/masstik.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                        >{locale.footer.sourceCode}</Link>
                    </span>
                    <span className="text-gray">© 2026 MaSStiK</span>
                </div>
            </div>
        </footer>
    )
}
