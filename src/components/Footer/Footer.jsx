"use client"
import Link from "next/link"
import scrollToElement from "@/utils/scrollToElement"

import { ArrowUp } from "lucide-react"

import "./Footer.css"

export default function Footer() {
    return (
        <footer>
            <div className="flex-row footer__content">
                <div className="flex-col gap-2">
                    <span>MaSStiK.dev</span>
                    <span>
                        <span className="text-gray">Built with </span>
                        <Link
                            href="https://nextjs.org/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >Next.js</Link>
                    </span>
                    <span className="text-gray">Colors inspired by VS Code & Monokai Pro</span>
                </div>

                <div className="flex-col gap-2">
                    <button
                        className="flex-center gap-1"
                        onClick={() => scrollToElement("page-top")}
                    >
                        <ArrowUp size={16} color="var(--green)" />
                        <span className="fs-medium text-green">Back to top</span>
                    </button>
                    <span>
                        <Link
                            href="https://github.com/MaSStiK/masstik.dev"
                            target="_blank"
                            rel="noopener noreferrer"
                        >Source code</Link>
                    </span>
                    <span className="text-gray">© 2026 MaSStiK</span>
                </div>
            </div>
        </footer>
    )
}
