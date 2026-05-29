import type { ComponentType } from "react"
import { Mail, Phone } from "lucide-react"
import { SiGithub, SiPagekit } from "@icons-pack/react-simple-icons"
import { routes } from "./routes"

type ContactLink = {
    label: string
    href: string
    icon: ComponentType<{ className?: string }>
    external?: boolean
}

export const heroContent = {
    eyebrow: "FRONTEND ENGINEERING & DESIGN",
    title: "Crafting Digital Experiences with",
    emphasis: "Precision.",
    description:
        "Building responsive, polished, and user-focused web experiences through clean frontend engineering, thoughtful UI design, and smooth interaction details.",
    actions: [
        {
            label: "VIEW FEATURED WORK",
            href: routes.featuredWork,
            variant: "primary",
        },
        {
            label: "READ MANIFESTO",
            href: routes.about,
            variant: "outline",
        },
    ],
}

export const contactContent = {
    eyebrow: "CONTACT",
    title: "Let’s build something clean and useful.",
    description:
        "Open to frontend projects, UI/UX collaboration, and fullstack product ideas. Send me a message and let’s talk about the details.",
}

export const contactLinks: ContactLink[] = [
    {
        label: "WhatsApp",
        href: "https://wa.me/6289662824533",
        icon: Phone,
        external: true,
    },
    {
        label: "Email Me",
        href: "mailto:nabilmhilmi21@gmail.com",
        icon: Mail,
    },
    {
        label: "GitHub",
        href: "https://github.com/NabilHilmi21",
        icon: SiGithub,
        external: true,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/nabil-hilmi-b73974324/",
        icon: SiPagekit,
        external: true,
    }, 
    
]
