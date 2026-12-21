"use client"
import Image from "next/image"
import { HardDrive } from "lucide-react";
import useLocale from "@/hooks/useLocale"
import LanguageSwitcher from "./LanguageSwitcher/LanguageSwitcher"
import Navigation from "./Navigation/Navigation";

import "./Header.css"

export default function Header() {
    const locale = useLocale()

    return (
        <header>
            <div className="flex-row header__content">
                <div className="flex-row header__title">
                    <Image
                        src="/icon.svg"
                        alt="MaSStiK"
                        width={50}
                        height={50}
                    />
                    <span>MaSStiK <span className="text-purple">Dev</span></span>
                </div>

                <Navigation />

                <div className="flex-row gap-2">
                    <LanguageSwitcher />

                    <button className="header-button">
                        <HardDrive size={16} />
                        {locale.header.disc}
                    </button>
                </div>
            </div>
        </header>
    )
}
