export type WorkProject = {
    id: string
    title: string
    status: "on going" | "completed" | "on hold"
    description: string
    stack: string[]
}

export const workProjects: WorkProject[] = [
    {
        id: "01",
        title: "Music Archives",
        status: "on going",
        description:
            "A refined music management platform shaped around clean browsing, precise metadata, and a calm editorial interface.",
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Radix UI"],
    },
    {
        id: "02",
        title: "Risk Profiler",
        status: "on going",
        description:
            "A business-risk analysis platform for UMKM teams, turning structured inputs into clear, readable decision support.",
        stack: ["Next.js", "Python", "Machine Learning"],
    },
    {
        id: "03",
        title: "Portfolio Architecture",
        status: "completed",
        description:
            "A personal portfolio system built around motion, sparse composition, and an intentionally premium browsing rhythm.",
        stack: ["React", "Tailwind CSS", "Motion"],
    },
    {
        id: "04",
        title: "Frontend Experiments",
        status: "on going",
        description:
            "A collection of interaction studies exploring responsive layouts, component behavior, and polished micro-details.",
        stack: ["React", "JavaScript", "CSS"],
    },
]

export const workCapabilities = [
    "Responsive interface systems",
    "Animated product storytelling",
    "Design-to-code execution",
    "Frontend architecture",
]
