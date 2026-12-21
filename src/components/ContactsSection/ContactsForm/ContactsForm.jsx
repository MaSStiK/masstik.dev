import useLocale from "@/hooks/useLocale"

import { Send } from "lucide-react"

import "./ContactsForm.css"

export default function ContactsForm() {
    const locale = useLocale()
    
    return (
        <div className="window window-shadow contacts__console">
            <div className="window__header">
                <span className="font-console text-gray">{`// send-message.sh`}</span>
            </div>
            <form className="window__inner">
                <div className="flex-col gap-2">
                    <label htmlFor="nickname">
                        <span>$</span> {locale.contacts.form.name}
                    </label>
                    <input
                        className="text-input"
                        id="nickname"
                        type="text"
                        name="nickname"
                        placeholder="nickname"
                        autoComplete="name"
                        required
                    />
                </div>

                <div className="flex-col gap-2">
                    <label htmlFor="email">
                        <span>$</span> {locale.contacts.form.email}
                    </label>
                    <input
                        className="text-input"
                        id="email"
                        type="email"
                        name="email"
                        autoComplete="email"
                        placeholder="your@gmail.com"
                    />
                </div>

                <div className="flex-col gap-2">
                    <label htmlFor="message">
                        <span>$</span> {locale.contacts.form.message}
                    </label>
                    <textarea
                        className="text-input"
                        id="message"
                        name="message"
                        placeholder={locale.contacts.form.messagePlaceholder}
                        rows={5}
                        required
                    ></textarea>
                </div>

                <button
                    className="button button--purple default-transition"
                    type="submit"
                >
                    <Send size={16}/>
                    {locale.contacts.form.send}
                </button>
            </form>
        </div>
    )
}
