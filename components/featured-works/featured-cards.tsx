 "use client"

import Link from "next/link"
import { motion } from "motion/react"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { ease } from "@/lib/animation"
import { featuredProjects } from "../../lib/featured-work-data"
import { routes } from "@/lib/routes"

const fadeUp = {
    initial: {
        opacity: 0,
        y: 24,
        filter: "blur(8px)",
    },
    whileInView: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
    },
    viewport: {
        once: true,
        amount: 0.3,
    },
    transition: {
        duration: 0.8,
        ease,
    },
}

export default function FeaturedCards() {
    return (
        <section className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <motion.div {...fadeUp} className="space-y-2">
                    <p className="text-xs tracking-[0.25em] text-muted-foreground">
                        SELECTED WORK
                    </p>

                    <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">
                        Featured Works
                    </h2>

                    <p className="max-w-md text-sm text-muted-foreground">
                        A curated collection of recent engineering projects.
                    </p>
                </motion.div>

                <motion.div
                    {...fadeUp}
                    transition={{
                        ...fadeUp.transition,
                        delay: 0.1,
                    }}
                >
                    <Link
                        href={routes.work}
                        className="group flex w-fit items-center gap-2 text-xs tracking-widest sm:text-sm"
                    >
                        <span>VIEW ARCHIVES</span>

                        <ArrowRight className="size-5 -rotate-45 transition duration-300 group-hover:rotate-0" />
                    </Link>
                </motion.div>
            </div>

            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="h-px origin-left bg-border"
            />

            <div className="grid grid-cols-1 gap-4 lg:h-[500px] lg:grid-cols-[2fr_1fr]">
                {featuredProjects.map((project, index) => {
                    const Icon = project.icon

                    return (
                        <motion.article
                            key={project.title}
                            {...fadeUp}
                            transition={{
                                ...fadeUp.transition,
                                delay: index * 0.12,
                            }}
                            whileHover={{
                                y: -8,
                            }}
                            className="
                                group relative overflow-hidden border bg-background
                                p-6 sm:p-8 lg:h-full
                            "
                        >
                            <Link
                                href={project.roadmapHref}
                                aria-label={`View ${project.title} in the work archive`}
                                className="absolute inset-0 z-20"
                            />

                            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.06),transparent_65%)]" />
                                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-400/70 to-transparent" />
                            </div>

                            <div className="relative flex h-full flex-col justify-between gap-16">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <motion.div
                                            whileHover={{
                                                y: -4,
                                                scale: 1.03,
                                            }}
                                            transition={{
                                                duration: 0.35,
                                                ease,
                                            }}
                                            className="
                                                rounded-full border
                                                bg-background/80 p-3
                                                text-muted-foreground
                                                backdrop-blur-xl
                                                transition-colors duration-300
                                                group-hover:text-foreground
                                            "
                                        >
                                            <Icon className="size-6" />
                                        </motion.div>

                                        <span className="text-xs tracking-[0.25em] text-muted-foreground">
                                            {project.id}
                                        </span>
                                    </div>

                                    <ArrowUpRight
                                        className="
                                            size-5 opacity-30
                                            transition-all duration-300
                                            group-hover:translate-x-1
                                            group-hover:-translate-y-1
                                            group-hover:opacity-100
                                        "
                                    />
                                </div>

                                <div className="space-y-5">
                                    <div className="flex flex-wrap gap-2">
                                        {project.techstack.map((tech) => (
                                            <span
                                                key={tech}
                                                className="
                                                    border px-3 py-2 text-xs uppercase
                                                    text-muted-foreground
                                                    transition-colors duration-300
                                                    group-hover:text-foreground
                                                    sm:px-4
                                                "
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="max-w-xl space-y-3">
                                        <h3 className="font-heading text-3xl tracking-tight sm:text-4xl">
                                            {project.title}
                                        </h3>

                                        <p className="max-w-lg text-sm leading-6 text-muted-foreground">
                                            {project.subtitle}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.article>
                    )
                })}
            </div>
        </section>
    )
}
