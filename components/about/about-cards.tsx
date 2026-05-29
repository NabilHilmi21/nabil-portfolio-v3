"use client"

import { motion } from "motion/react"
import { fadeUp, ease } from "@/lib/animation"
import { aboutCards } from "../../lib/about-data"

const container = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
}


export default function AboutCards() {
    return (
        <section id="expertise" className="space-y-8">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={container}
                className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
            >
                <motion.div variants={fadeUp}>
                    <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">
                        Technical Expertise
                    </h2>
                </motion.div>

                <motion.div variants={fadeUp}>
                    <p className="text-xs tracking-[0.25em] text-muted-foreground">
                        WHAT I WORK WITH
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{
                    duration: 0.9,
                    ease: ease,
                }}
                className="h-px origin-left bg-border"
            />

            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={container}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
            >
                {aboutCards.map((card) => {
                    const Icon = card.icon

                    return (
                        <motion.div
                            key={card.title}
                            variants={fadeUp}
                            whileHover={{
                                y: -8,
                            }}
                            transition={{
                                duration: 0.3,
                                ease: "easeOut",
                            }}
                            className="
                                group relative overflow-hidden border bg-background
                                p-6 md:p-8
                            "
                        >
                            <div className="absolute inset-x-0 top-0 h-px scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />

                            <div className="flex min-h-[300px] flex-col justify-between">
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <h3 className="flex items-center gap-4 text-xs tracking-[0.18em] sm:text-sm">
                                            <Icon className="size-4 shrink-0 sm:size-[18px]" />
                                            {card.title}
                                        </h3>
                                    </div>

                                    <p className="text-sm leading-7 text-muted-foreground">
                                        {card.description}
                                    </p>
                                </div>

                                <div className="mt-10 flex flex-wrap gap-2">
                                    {card.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="
                                                border px-3 py-2 text-xs
                                                text-muted-foreground
                                                transition-colors duration-300
                                                group-hover:text-foreground
                                                sm:px-4 sm:text-sm
                                            "
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )
                })}
            </motion.div>
        </section>
    )
}
