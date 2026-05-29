import type { LucideIcon } from "lucide-react"
import { Cloud, Code2, Command, Database, Layers, Layers3, PencilRuler } from "lucide-react"

export type AboutCard = {
    title: string
    icon: LucideIcon
    description: string
    skills: string[]
}

export type AboutTimelineItem = {
    year: string
    title: string
    tag: string
    icon: LucideIcon
    description: string
}

export const aboutIntroContent = {
    eyebrow: "ABOUT THE CRAFT",
    title: "Building clean interfaces through design and code.",
    paragraphs: [
        "Nabil Hilmi, a frontend developer and UI/UX designer focused on creating responsive, polished, and user-friendly web experiences.",
        "My work combines React, Next.js, Tailwind CSS, and TypeScript with a strong eye for visual hierarchy, usability, and component structure.",
    ],
    stats: [
        ["01", "Frontend"],
        ["02", "UI Design"],
        ["03", "Fullstack"],
    ],
    visualTitle: "Design × Engineering",
    visualDescription:
        "A visual system representing the way I combine frontend development, UI design, and interaction details.",
}

export const aboutOrbitItems = [
    {
        icon: Code2,
        className: "absolute right-5 top-5 sm:right-8 sm:top-8",
        animate: { y: [0, -10, 0] },
        duration: 6,
    },
    {
        icon: Layers,
        className: "absolute bottom-6 left-5 sm:bottom-8 sm:left-8",
        animate: { y: [0, 10, 0] },
        duration: 7,
    },
]

export const aboutCards: AboutCard[] = [
    {
        title: "FRONTEND ENGINEERING",
        icon: Command,
        description:
            "Building responsive interfaces with React, Next.js, Tailwind CSS, and TypeScript. Focused on clean components, smooth interactions, and scalable UI structure.",
        skills: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    },
    {
        title: "UI/UX DESIGN",
        icon: PencilRuler,
        description:
            "Designing modern digital experiences with strong visual hierarchy, clean layouts, responsive behavior, and user-focused interactions.",
        skills: ["UI Design", "UX Thinking", "Responsive Design", "Design Systems"],
    },
    {
        title: "BACKEND & SYSTEMS",
        icon: Cloud,
        description:
            "Working with backend logic, APIs, databases, and fullstack workflows using Node.js, Go, and PostgreSQL to build more complete applications.",
        skills: ["Node.js", "Go", "REST APIs", "PostgreSQL"],
    },
]

export const aboutTimeline: AboutTimelineItem[] = [
    {
        year: "2024",
        title: "Started Building Interfaces",
        tag: "FOUNDATION",
        icon: Code2,
        description:
            "Learned the fundamentals of HTML, CSS, JavaScript, responsive layouts, and started turning design ideas into real web pages.",
    },
    {
        year: "2025",
        title: "React & Frontend Projects",
        tag: "FRONTEND",
        icon: Layers3,
        description:
            "Built frontend projects using React, Next.js, TypeScript, and Tailwind CSS while improving component structure and UI consistency.",
    },
    {
        year: "2026",
        title: "Fullstack & Product Thinking",
        tag: "GROWTH",
        icon: Database,
        description:
            "Started working with backend logic, APIs, databases, and product-focused projects like Music Archives and Risk Profiler.",
    },
]
