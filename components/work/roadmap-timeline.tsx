import { motion } from "motion/react"

import { ease } from "@/lib/animation"
import type { WorkProject } from "../../lib/work-data"

type RoadmapTimelineProps = {
    activeProjectId: string
    projects: WorkProject[]
    onActivateProject: (projectId: string) => void
    onSelectProject: (projectId: string) => void
}

export default function RoadmapTimeline({
    activeProjectId,
    onActivateProject,
    projects,
    onSelectProject,
}: RoadmapTimelineProps) {
    return (
        <div className="divide-y border">
            {projects.map((project, index) => (
                <motion.article
                    key={project.id}
                    initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.65, delay: index * 0.06, ease }}
                    id={`work-roadmap-${project.id}`}
                    onMouseEnter={() => onActivateProject(project.id)}
                    onFocus={() => onActivateProject(project.id)}
                    className={`grid gap-4 p-6 transition-colors ${
                        activeProjectId === project.id
                            ? "bg-muted/35"
                            : "hover:bg-muted/25"
                    } sm:grid-cols-[0.35fr_0.65fr]`}
                >
                    <button
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className="text-left font-heading text-2xl tracking-tight"
                    >
                        {project.title}
                    </button>

                    <div className="space-y-4">
                        <p className="text-sm leading-7 text-muted-foreground">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {project.stack.map((tech) => (
                                <span
                                    key={tech}
                                    className="border px-2.5 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </motion.article>
            ))}
        </div>
    )
}
