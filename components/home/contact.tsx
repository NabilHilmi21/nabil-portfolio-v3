"use client"

import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { fadeUp, ease } from "@/lib/animation"
import { contactContent, contactLinks } from "../../lib/home-data"

export default function ContactSection() {
    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ staggerChildren: 0.12 }}
            className="space-y-8"
        >
            <motion.div
                variants={fadeUp}
                transition={{ duration: 0.8, ease }}
                className="border bg-background p-6 sm:p-8 lg:p-12"
            >
                <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">
                    <div className="space-y-6">
                        <p className="text-xs tracking-[0.25em] text-muted-foreground">
                            {contactContent.eyebrow}
                        </p>

                        <h2 className="font-heading text-4xl tracking-tight sm:text-5xl lg:text-6xl">
                            {contactContent.title}
                        </h2>

                        <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
                            {contactContent.description}
                        </p>
                    </div>

                    <div className="flex flex-col justify-end gap-3">
                        {contactLinks.map((link) => {
                            const Icon = link.icon

                            return (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target={link.external ? "_blank" : undefined}
                                    rel={link.external ? "noreferrer" : undefined}
                                    className="group flex items-center justify-between border px-5 py-4 text-sm transition-colors duration-300 hover:bg-white hover:text-black"
                                >
                                    <span className="flex items-center gap-3">
                                        <Icon className="size-[18px]" />
                                        {link.label}
                                    </span>

                                    <ArrowRight className="size-5 -rotate-45 transition-transform duration-300 group-hover:rotate-0" />
                                </a>
                            )
                        })}
                    </div>
                </div>
            </motion.div>
        </motion.section>
    )
}
