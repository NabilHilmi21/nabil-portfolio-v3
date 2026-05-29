import { routes } from "./routes"

export const siteBrand = {
    name: "Nabil Hilmi",
    href: routes.home,
    description:
        "Frontend developer and UI/UX designer building clean, responsive, and user-focused digital experiences.",
}

export const navLinks = [
    { label: "Home", href: routes.home },
    { label: "Work", href: routes.featuredWork },
    { label: "About", href: routes.about },
    { label: "Contact", href: routes.contact },
]

export const footerLinks = [
    { label: "Work", href: routes.featuredWork },
    { label: "About", href: routes.about },
    { label: "Expertise", href: routes.expertise },
    { label: "Contact", href: routes.contact },
]

export const footerCopyright =
    "© 2026 Nabil Hilmi. All rights reserved."
