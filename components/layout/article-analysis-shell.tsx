"use client"

import { useState, type ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, PanelLeftOpen, X } from "lucide-react"

import { routes } from "@/lib/routes"
import { type WorkProject, workProjects } from "@/lib/work-data"
import Footer from "./footer"
import Navbar from "./navbar"

const articleHrefs: Record<string, string> = {
    "01": routes.musicArchivesAnalysis,
    "02": routes.riskProfilerAnalysis,
    "03": routes.portfolioDesign,
    "04": routes.frontendExperimentsAnalysis,
}

const statusLabels: Record<WorkProject["status"], string> = {
    "on going": "In Progress",
    completed: "Completed",
    "on hold": "On Hold",
}

type ArticleAnalysisShellProps = {
    children: ReactNode
}

export default function ArticleAnalysisShell({
    children,
}: ArticleAnalysisShellProps) {
    const pathname = usePathname()
    const [open, setOpen] = useState(false)

    return (
        <div id="top">
            <Navbar />

            <div className="mx-auto max-w-[1500px] px-8 pb-16 pt-28 lg:px-12 xl:px-16">
                <ArticleSidebarToggle onClick={() => setOpen(true)} />
                <ArticleSidebar
                    onClose={() => setOpen(false)}
                    open={open}
                    pathname={pathname}
                />

                <div className="min-w-0">{children}</div>
            </div>

            <Footer />
        </div>
    )
}

function ArticleSidebarToggle({ onClick }: { onClick: () => void }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="fixed left-4 top-24 z-40 flex items-center gap-2 border bg-background/90 px-4 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-xl transition-colors duration-300 hover:text-foreground sm:left-6 lg:left-8"
            aria-label="Open work index"
        >
            <PanelLeftOpen className="size-4" />
        </button>
    )
}

type ArticleSidebarProps = {
    onClose: () => void
    open: boolean
    pathname: string
}

function ArticleSidebar({ onClose, open, pathname }: ArticleSidebarProps) {
    return (
        <div
            className={`fixed inset-0 z-[60] transition ${
                open ? "pointer-events-auto" : "pointer-events-none"
            }`}
            aria-hidden={!open}
        >
            <button
                type="button"
                onClick={onClose}
                className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${
                    open ? "opacity-100" : "opacity-0"
                }`}
                aria-label="Close work index overlay"
            />

            <aside
                className={`absolute left-0 top-0 flex h-full w-[min(360px,calc(100vw-32px))] flex-col border-r bg-background transition-transform duration-300 ease-out ${
                    open ? "translate-x-0" : "-translate-x-full"
                }`}
                aria-label="Article work index"
            >
                <div className="border-b p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                            Work Index
                        </p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="border p-2 text-muted-foreground transition-colors duration-300 hover:text-foreground"
                            aria-label="Close work index"
                        >
                            <X className="size-4" />
                        </button>
                    </div>

                    <Link
                        href={routes.work}
                        onClick={onClose}
                        className="group mt-8 flex items-center justify-between text-sm"
                    >
                        Full Roadmap
                        <ArrowUpRight className="size-4 opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                    </Link>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto">
                    <WorkIndex onNavigate={onClose} pathname={pathname} />
                </div>
            </aside>
        </div>
    )
}

function WorkIndex({
    onNavigate,
    pathname,
}: {
    onNavigate: () => void
    pathname: string
}) {
    return (
        <nav aria-label="Article work index" className="divide-y">
            {workProjects.map((project) => (
                <WorkIndexLink
                    key={project.id}
                    onNavigate={onNavigate}
                    pathname={pathname}
                    project={project}
                />
            ))}
        </nav>
    )
}

type WorkIndexLinkProps = {
    onNavigate: () => void
    pathname: string
    project: (typeof workProjects)[number]
}

function WorkIndexLink({ onNavigate, pathname, project }: WorkIndexLinkProps) {
    const href = articleHrefs[project.id] ?? routes.workRoadmapItem(project.id)
    const isActive = pathname === href

    return (
        <Link
            href={href}
            onClick={onNavigate}
            className={`group relative block transition-colors duration-300 ${
                isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
            } p-5`}
        >
            <span
                className={`absolute left-0 top-0 h-full w-px bg-primary ${
                    isActive ? "opacity-100" : "opacity-0"
                }`}
            />

            <span className="flex items-center justify-between gap-4">
                <span className="text-[11px] uppercase tracking-[0.25em]">
                    {project.id}
                </span>
                <ArrowUpRight className="size-4 opacity-40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
            </span>

            <span className="mt-5 block font-heading text-2xl tracking-tight">
                {project.title}
            </span>

            <span
                className={`mt-3 block text-xs uppercase tracking-[0.18em] ${
                    isActive ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}
            >
                {statusLabels[project.status]}
            </span>
        </Link>
    )
}
