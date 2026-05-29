"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import ActiveProjectPanel from "./active-project-panel"
import PageBreadcrumbs from "@/components/navigation/page-breadcrumbs"
import RoadmapTimeline from "./roadmap-timeline"
import WorkHero from "./work-hero"
import WorkNextDirection from "./work-next-direction"
import { routes } from "@/lib/routes"
import { workCapabilities, workProjects } from "../../lib/work-data"

export default function WorkRoadmapPage() {
    const [activeProjectId, setActiveProjectId] = useState(workProjects[0].id)
    const autoScrollUntilRef = useRef(0)

    const activateProject = useCallback((projectId: string) => {
        if (Date.now() < autoScrollUntilRef.current) {
            return
        }

        setActiveProjectId(projectId)
    }, [])

    const scrollToProject = useCallback((projectId: string) => {
        window.requestAnimationFrame(() => {
            autoScrollUntilRef.current = Date.now() + 900
            setActiveProjectId(projectId)

            document
                .getElementById(`work-roadmap-${projectId}`)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                })
        })
    }, [])

    useEffect(() => {
        const projectId = window.location.hash.replace("#work-roadmap-", "")

        if (!workProjects.some((project) => project.id === projectId)) {
            return
        }

        window.requestAnimationFrame(() => {
            autoScrollUntilRef.current = Date.now() + 900
            setActiveProjectId(projectId)

            document
                .getElementById(`work-roadmap-${projectId}`)
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                })
        })
    }, [])

    const selectedProject = useMemo(
        () =>
            workProjects.find((project) => project.id === activeProjectId) ??
            workProjects[0],
        [activeProjectId]
    )

    return (
        <main className="space-y-24 pt-28">
            <PageBreadcrumbs
                backHref={routes.featuredWork}
                backLabel="Back to home"
                items={[
                    { label: "Home", href: routes.home },
                    { label: "Work" },
                ]}
            />

            <WorkHero capabilities={workCapabilities} />

            <section className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
                <ActiveProjectPanel
                    activeProjectId={activeProjectId}
                    onSelectProject={scrollToProject}
                    projects={workProjects}
                    selectedProject={selectedProject}
                />

                <RoadmapTimeline
                    activeProjectId={activeProjectId}
                    onActivateProject={activateProject}
                    onSelectProject={scrollToProject}
                    projects={workProjects}
                />
            </section>

            <WorkNextDirection />
        </main>
    )
}
