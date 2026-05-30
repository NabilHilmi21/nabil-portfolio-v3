import { motion } from "motion/react"

import { ease } from "@/lib/animation"
import type { WorkProject } from "../../lib/work-data"

type ActiveProjectPanelProps = {
    activeProjectId: string
    projects: WorkProject[]
    selectedProject: WorkProject
    onSelectProject: (projectId: string) => void
}

export default function ActiveProjectPanel({
    activeProjectId,
    projects,
    selectedProject,
    onSelectProject,
}: ActiveProjectPanelProps) {
    return (
        <motion.aside
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease }}
            className="h-fit space-y-5 lg:sticky lg:top-28"
        >
            <div className="border bg-background p-6">
                <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.25em] text-muted-foreground">
                        ACTIVE STOP
                    </span>
                    <span className="text-xs tracking-[0.25em] text-muted-foreground">
                        {selectedProject.status}
                    </span>
                </div>

                <div className="mt-10 space-y-4">
                    <p className="text-xs tracking-[0.25em] text-muted-foreground">
                        {selectedProject.status}
                    </p>
                    <h2 className="font-heading text-4xl tracking-tight">
                        {selectedProject.title}
                    </h2>
                    <p className="text-sm leading-7 text-muted-foreground">
                        {selectedProject.description}
                    </p>
                </div>

                <div className="mt-8 flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                        <span
                            key={tech}
                            className="border px-3 py-2 text-[11px] uppercase tracking-widest text-muted-foreground"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-4 border">
                {projects.map((project) => (
                    <button
                        key={project.id}
                        type="button"
                        onClick={() => onSelectProject(project.id)}
                        className={`h-16 border-r text-xs tracking-[0.2em] transition-colors last:border-r-0 ${
                            activeProjectId === project.id
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        aria-label={`Show ${project.title}`}
                    >
                        {project.id}
                    </button>
                ))}
            </div>
        </motion.aside>
    )
}
