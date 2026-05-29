"use client"

import { motion } from "motion/react"
import { ease } from "@/lib/animation"
import { aboutTimeline } from "../../lib/about-data"

export default function AboutTimeline() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">
                    Timeline
                </h2>

                <p className="text-xs tracking-[0.25em] text-muted-foreground">
                    DEVELOPMENT JOURNEY
                </p>
            </div>

            <hr />

            <div className="relative">
                <div className="absolute left-4 top-0 h-full w-px bg-border md:left-1/2" />

                <div className="space-y-10">
                    {aboutTimeline.map((item, index) => {
                        const Icon = item.icon

                        return (
                            <motion.div
                                key={item.title}
                                initial={{
                                    opacity: 0,
                                    y: 24,
                                    filter: "blur(8px)",
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                    filter: "blur(0px)",
                                }}
                                viewport={{ once: true, margin: "-80px" }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                    ease,
                                }}
                                className="
                                    group relative grid gap-6 pl-12
                                    md:grid-cols-2 md:gap-12 md:pl-0
                                "
                            >
                                <div
                                    className={`
                                        ${
                                            index % 2 === 0
                                                ? "md:text-right md:pr-12"
                                                : "md:col-start-2 md:pl-12"
                                        }
                                    `}
                                >
                                    <motion.div
                                        whileHover={{ y: -6 }}
                                        transition={{
                                            duration: 0.3,
                                            ease: "easeOut",
                                        }}
                                        className="
                                            border bg-background p-6
                                            transition-all duration-300
                                            group-hover:shadow-[0_0_50px_rgba(255,255,255,0.06)]
                                        "
                                    >
                                        <div className="mb-6 flex items-center justify-between gap-4 md:inline-flex md:flex-row-reverse">
                                            <span className="text-xs tracking-[0.25em] text-muted-foreground">
                                                {item.tag}
                                            </span>

                                            <Icon
                                                size={18}
                                                className="
                                                    text-muted-foreground
                                                    transition-transform duration-300
                                                    group-hover:scale-110
                                                "
                                            />
                                        </div>

                                        <h3 className="font-heading text-2xl sm:text-3xl">
                                            {item.title}
                                        </h3>

                                        <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                </div>

                                <motion.div
                                    whileHover={{ scale: 1.25 }}
                                    transition={{
                                        duration: 0.3,
                                        ease: "easeOut",
                                    }}
                                    className="
                                        absolute left-0 top-6 z-10
                                        flex h-8 w-8 items-center justify-center
                                        rounded-full border bg-background
                                        text-[10px] font-medium

                                        md:left-1/2 md:-translate-x-1/2
                                    "
                                >
                                    {item.year}
                                </motion.div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}   
