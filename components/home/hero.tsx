"use client"

import { motion } from "motion/react"
import { fadeUp, ease } from "@/lib/animation"
import { heroContent } from "../../lib/home-data"

export default function Hero() {
    return (
        <section className="relative flex min-h-screen flex-col justify-center overflow-hidden py-24">
            <motion.div
                initial="hidden"
                animate="visible"
                transition={{
                    staggerChildren: 0.12,
                    delayChildren: 0.15,
                }}
                className="space-y-8"
            >
                <motion.h4
                    variants={fadeUp}
                    transition={{
                        duration: 0.9,
                        ease: ease
                    }}
                    className="text-xs tracking-[0.25em] text-muted-foreground sm:text-sm"
                >
                    {heroContent.eyebrow}
                </motion.h4>

                <div className="max-w-3xl space-y-6 sm:space-y-8">
                    <motion.h1
                        variants={fadeUp}
                        transition={{
                            duration: 1,
                            ease: ease,
                        }}
                        className="font-heading text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        {heroContent.title}{" "}
                        <span className="italic">{heroContent.emphasis}</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        transition={{
                            duration: 1,
                            ease: ease,
                        }}
                        className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base"
                    >
                        {heroContent.description}
                    </motion.p>
                </div>

                <motion.div
                    variants={fadeUp}
                    transition={{
                        duration: 1,
                        ease: ease,
                    }}
                    className="flex flex-col gap-3 text-xs tracking-widest sm:flex-row sm:text-sm"
                >
                    {heroContent.actions.map((action) => (
                        <motion.a
                            key={action.label}
                            href={action.href}
                            whileHover={{
                                y: -2,
                                opacity: action.variant === "primary" ? 0.9 : 1,
                                backgroundColor:
                                    action.variant === "outline"
                                        ? "rgba(255,255,255,0.04)"
                                        : undefined,
                            }}
                            transition={{
                                duration: 0.25,
                                ease: "easeOut",
                            }}
                            className={
                                action.variant === "primary"
                                    ? "bg-primary px-6 py-4 text-black sm:px-8"
                                    : "border px-6 py-4 sm:px-8"
                            }
                        >
                            {action.label}
                        </motion.a>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
