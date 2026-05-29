import type { LucideIcon } from "lucide-react"
import { Activity, Music2 } from "lucide-react"
import { routes } from "./routes"

export type FeaturedProject = {
    id: string
    roadmapHref: string
    title: string
    subtitle: string
    techstack: string[]
    icon: LucideIcon
}

export const featuredProjects: FeaturedProject[] = [
    {
        id: "01",
        roadmapHref: routes.workRoadmapItem("01"),
        title: "Music Archives",
        subtitle:
            "A modern music management platform focused on clean interaction design, responsive layouts, and scalable frontend structure.",
        techstack: ["Next.js", "TypeScript", "PostgreSQL", "Radix UI"],
        icon: Music2,
    },
    {
        id: "02",
        roadmapHref: routes.workRoadmapItem("02"),
        title: "Risk Profiler",
        subtitle:
            "A data-driven platform for analyzing UMKM business risks with structured insights and clean visual presentation.",
        techstack: ["Next.js", "Python", "Machine Learning"],
        icon: Activity,
    },
]
