import type { LucideIcon } from "lucide-react"
import { Activity, Database, Layers3, Music2 } from "lucide-react"
import { routes } from "./routes"

export type WorkProject = {
    id: string
    phase: string
    year: string
    title: string
    status: string
    description: string
    outcome: string
    stack: string[]
    icon: LucideIcon
    direction: "left" | "right"
    detailHref?: string
    detailLabel?: string
}

export const workProjects: WorkProject[] = [
    {
        id: "01",
        phase: "Archive System",
        year: "2026",
        title: "Music Archives",
        status: "Featured Build",
        description:
            "A refined music management platform shaped around clean browsing, precise metadata, and a calm editorial interface.",
        outcome:
            "Designed the core product surface, structured reusable UI patterns, and shaped a responsive flow for managing collections.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Radix UI"],
        icon: Music2,
        direction: "left",
        detailHref: routes.musicArchivesAnalysis,
        detailLabel: "Open progress dossier",
    },
    {
        id: "02",
        phase: "Intelligence Layer",
        year: "2026",
        title: "Risk Profiler",
        status: "Data Product",
        description:
            "A business-risk analysis platform for UMKM teams, turning structured inputs into clear, readable decision support.",
        outcome:
            "Built a focused presentation layer for complex signals, with emphasis on legibility, hierarchy, and operational clarity.",
        stack: ["Next.js", "Python", "Machine Learning"],
        icon: Activity,
        direction: "right",
        detailHref: routes.riskProfilerAnalysis,
        detailLabel: "Open progress dossier",
    },
    {
        id: "03",
        phase: "Interface System",
        year: "2025",
        title: "Portfolio Architecture",
        status: "Design System",
        description:
            "A personal portfolio system built around motion, sparse composition, and an intentionally premium browsing rhythm.",
        outcome:
            "Created reusable layout sections, animated content reveals, and a consistent visual language for presenting work.",
        stack: ["React", "Tailwind CSS", "Motion"],
        icon: Layers3,
        direction: "left",
        detailHref: routes.portfolioDesign,
        detailLabel: "Read design article",
    },
    {
        id: "04",
        phase: "Product Foundation",
        year: "2025",
        title: "Frontend Experiments",
        status: "Practice Lab",
        description:
            "A collection of interaction studies exploring responsive layouts, component behavior, and polished micro-details.",
        outcome:
            "Developed stronger instincts for spacing, motion timing, state handling, and building UI that feels deliberate.",
        stack: ["React", "JavaScript", "CSS"],
        icon: Database,
        direction: "right",
        detailHref: routes.frontendExperimentsAnalysis,
        detailLabel: "Open atelier notes",
    },
]

export const workCapabilities = [
    "Responsive interface systems",
    "Animated product storytelling",
    "Design-to-code execution",
    "Frontend architecture",
]
