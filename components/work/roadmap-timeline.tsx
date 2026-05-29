import { motion } from "motion/react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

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
        <div className="relative">
            <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1.1, ease }}
                className="absolute left-4 top-0 h-full w-px origin-top bg-border md:left-1/2"
            />

            <div className="space-y-8">
                {projects.map((project, index) => (
                    <RoadmapTimelineItem
                        key={project.id}
                        activeProjectId={activeProjectId}
                        index={index}
                        onActivateProject={onActivateProject}
                        onSelectProject={onSelectProject}
                        project={project}
                    />
                ))}
            </div>
        </div>
    )
}

type RoadmapTimelineItemProps = {
    activeProjectId: string
    index: number
    project: WorkProject
    onActivateProject: (projectId: string) => void
    onSelectProject: (projectId: string) => void
}

function RoadmapTimelineItem({
    activeProjectId,
    index,
    onActivateProject,
    project,
    onSelectProject,
}: RoadmapTimelineItemProps) {
    const Icon = project.icon
    const isActive = activeProjectId === project.id

    return (
        <motion.article
            initial={{
                opacity: 0,
                y: 28,
                filter: "blur(8px)",
            }}
            whileInView={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
            }}
            viewport={{ once: true, amount: 0.24 }}
            transition={{
                duration: 0.75,
                delay: index * 0.08,
                ease,
            }}
            id={`work-roadmap-${project.id}`}
            onMouseEnter={() => onActivateProject(project.id)}
            onFocus={() => onActivateProject(project.id)}
            className="relative grid scroll-mt-32 gap-6 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
        >
            <motion.button
                type="button"
                whileHover={{ scale: 1.18 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.3, ease }}
                onClick={() => onSelectProject(project.id)}
                className={`absolute left-0 top-8 z-30 flex size-8 items-center justify-center rounded-full border text-[10px] transition-colors md:left-1/2 md:-translate-x-1/2 ${
                    isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground"
                }`}
                aria-label={`Select ${project.title}`}
            >
                {project.id}
            </motion.button>

            <div
                className={
                    project.direction === "right"
                        ? "md:col-start-2 md:pl-12"
                        : "md:pr-12"
                }
            >
                <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.35, ease }}
                    className={`group relative overflow-hidden border bg-background p-6 transition-colors duration-300 sm:p-8 ${
                        isActive ? "border-zinc-400/60" : "border-border"
                    } ${project.detailHref ? "cursor-pointer" : ""}`}
                >
                    {project.detailHref ? (
                        <Link
                            href={project.detailHref}
                            aria-label={`Open details for ${project.title}`}
                            className="absolute inset-0 z-20"
                        />
                    ) : null}

                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_65%)]" />
                        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-400/70 to-transparent" />
                    </div>

                    <div className="relative space-y-14">
                        <div className="flex items-start justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="rounded-full border bg-background/80 p-3 text-muted-foreground backdrop-blur-xl transition-colors duration-300 group-hover:text-foreground">
                                    <Icon className="size-5" />
                                </div>

                                <div className="space-y-1">
                                    <p className="text-xs tracking-[0.25em] text-muted-foreground">
                                        {project.phase}
                                    </p>
                                    <p className="text-[11px] uppercase tracking-widest text-muted-foreground">
                                        {project.year}
                                    </p>
                                </div>
                            </div>

                            <ArrowUpRight className="size-5 opacity-30 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                        </div>

                        <div className="space-y-5">
                            <div className="space-y-3">
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                    {project.status}
                                </p>
                                <h3 className="font-heading text-3xl tracking-tight sm:text-4xl">
                                    {project.title}
                                </h3>
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {project.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="border px-3 py-2 text-[11px] uppercase tracking-widest text-muted-foreground transition-colors duration-300 group-hover:text-foreground"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                            {/* 
                                {project.detailHref ? (
                                    <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                                        {project.detailLabel ?? "Open project details"}
                                    </p>
                                ) : null}
                            */}
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.article>
    )
}
