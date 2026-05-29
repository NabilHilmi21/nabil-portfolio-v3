"use client"

import { motion } from "motion/react"
import { fadeUp, transition } from "@/lib/animation"
import { aboutIntroContent } from "../../lib/about-data"
import AboutOrbitVisual from "./about-orbit-visual"

export default function AboutIntro() {
    return (
        <section className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-18">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                    staggerChildren: 0.12,
                    delayChildren: 0.1,
                }}
                className="space-y-10"
            >
                <motion.p
                    variants={fadeUp}
                    transition={transition}
                    className="text-xs tracking-[0.25em] text-muted-foreground"
                >
                    {aboutIntroContent.eyebrow}
                </motion.p>

                <motion.h1
                    variants={fadeUp}
                    transition={transition}
                    className="font-heading text-4xl tracking-tighter sm:text-5xl lg:text-7xl"
                >
                    {aboutIntroContent.title}
                </motion.h1>

                <motion.div
                    variants={fadeUp}
                    transition={transition}
                    className="max-w-xl space-y-6 text-sm leading-7 tracking-wide text-muted-foreground sm:text-base"
                >
                    {aboutIntroContent.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </motion.div>

                <motion.div
                    variants={fadeUp}
                    transition={transition}
                    className="grid max-w-xl grid-cols-3 border"
                >
                    {aboutIntroContent.stats.map(([number, label]) => (
                        <div
                            key={label}
                            className="border-r p-4 last:border-r-0 sm:p-5"
                        >
                            <p className="text-xs text-muted-foreground">
                                {number}
                            </p>

                            <p className="mt-2 text-sm">{label}</p>
                        </div>
                    ))}
                </motion.div>
            </motion.div>

            <AboutOrbitVisual />
        </section>
    )
}
