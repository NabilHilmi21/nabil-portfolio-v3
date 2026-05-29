"use client"

import { motion } from "motion/react"
import { ArrowUpRight, Sparkles } from "lucide-react"

import { transition } from "@/lib/animation"
import { aboutIntroContent, aboutOrbitItems } from "../../lib/about-data"

export default function AboutOrbitVisual() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={transition}
            whileHover={{ y: -6 }}
            className="
                group relative min-h-[360px]
                overflow-hidden border bg-background
                p-6 transition-shadow duration-500
                hover:shadow-[0_0_80px_rgba(255,255,255,0.06)]
                sm:min-h-[420px] sm:p-8
            "
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08),transparent_38%)] opacity-70" />

            <motion.div
                animate={{ rotate: 360 }}
                transition={{
                    duration: 24,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    absolute left-1/2 top-1/2
                    h-48 w-48
                    -translate-x-1/2 -translate-y-1/2
                    rounded-full border border-dashed border-zinc-800
                    sm:h-72 sm:w-72
                "
            />

            <motion.div
                animate={{ rotate: -360 }}
                transition={{
                    duration: 34,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    absolute left-1/2 top-1/2
                    h-32 w-32
                    -translate-x-1/2 -translate-y-1/2
                    rounded-full border border-zinc-900
                    sm:h-48 sm:w-48
                "
            />

            {aboutOrbitItems.map((item, index) => {
                const Icon = item.icon

                return (
                    <motion.div
                        key={index}
                        animate={item.animate}
                        transition={{
                            duration: item.duration,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className={`
                            ${item.className}

                            rounded-full border bg-background/80 p-3
                            backdrop-blur-xl transition-colors duration-300
                            group-hover:bg-white group-hover:text-black
                            sm:p-4
                        `}
                    >
                        <Icon className="size-6 sm:size-8" />
                    </motion.div>
                )
            })}

            <div className="relative z-10 flex h-full min-h-[320px] flex-col justify-center sm:min-h-[360px]">
                <motion.div
                    whileHover={{ scale: 1.04 }}
                    transition={{
                        duration: 0.3,
                        ease: "easeOut",
                    }}
                    className="
                        mx-auto flex h-32 w-32 items-center justify-center
                        rounded-full border bg-background
                        shadow-[0_0_90px_rgba(255,255,255,0.08)]
                        sm:h-44 sm:w-44
                    "
                >
                    <Sparkles className="size-10 sm:size-14" />
                </motion.div>

                <div className="mt-8 text-center sm:mt-10">
                    <div className="flex items-center justify-center">
                        <h2 className="font-heading text-2xl sm:text-3xl">
                            {aboutIntroContent.visualTitle}
                        </h2>
                    </div>

                    <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-muted-foreground sm:max-w-sm">
                        {aboutIntroContent.visualDescription}
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
