"use client"

import Link from "next/link"

import PageBreadcrumbs from "@/components/navigation/page-breadcrumbs"
import WorkHero from "./work-hero"
import WorkNextDirection from "./work-next-direction"
import { routes } from "@/lib/routes"
import { type WorkProject, workCapabilities, workProjects } from "../../lib/work-data"

const statusLabels: Record<WorkProject["status"], string> = {
    "on going": "In Progress",
    completed: "Completed",
    "on hold": "On Hold",
}

const projectHrefs: Record<string, string> = {
    "01": routes.musicArchivesAnalysis,
    "02": routes.riskProfilerAnalysis,
    "03": routes.portfolioDesign,
    "04": routes.frontendExperimentsAnalysis,
}

export default function WorkRoadmapPage() {
    return (
        <main className="space-y-20 pt-28">
            <PageBreadcrumbs
                backHref={routes.featuredWork}
                backLabel="Back to home"
                items={[
                    { label: "Home", href: routes.home },
                    { label: "Work" },
                ]}
            />

            <WorkHero capabilities={workCapabilities} />

            <section className="divide-y border-y">
                {workProjects.map((project) => {
                    const content = (
                        <article
                            id={`work-roadmap-${project.id}`}
                            className="grid gap-4 py-6 transition-colors hover:bg-muted/25 sm:grid-cols-[0.35fr_0.65fr] sm:px-4"
                        >
                            <div className="space-y-3">
                                <h2 className="font-heading text-2xl tracking-tight sm:text-3xl">
                                    {project.title}
                                </h2>
                                <span className="inline-flex border px-2.5 py-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                                    {statusLabels[project.status]}
                                </span>
                            </div>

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
                        </article>
                    )

                    const href = projectHrefs[project.id]

                    if (!href) {
                        return <div key={project.id}>{content}</div>
                    }

                    return (
                        <Link key={project.id} href={href} className="block">
                            {content}
                        </Link>
                    )
                })}
            </section>

            <WorkNextDirection />
        </main>
    )
}
