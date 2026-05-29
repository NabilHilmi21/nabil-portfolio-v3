import Link from "next/link"
import { motion } from "motion/react"
import { ArrowUpRight, Sparkles } from "lucide-react"

import { ease } from "@/lib/animation"
import { routes } from "@/lib/routes"

export default function WorkNextDirection() {
    return (
        <motion.section
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease }}
            className="border p-6 sm:p-8"
        >
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl space-y-4">
                    <div className="flex items-center gap-3 text-xs tracking-[0.25em] text-muted-foreground">
                        <Sparkles className="size-4" />
                        NEXT DIRECTION
                    </div>
                    <h2 className="font-heading text-4xl tracking-tight sm:text-5xl">
                        Building toward sharper systems, stronger products, and
                        calmer interfaces.
                    </h2>
                </div>

                <Link
                    href={routes.contact}
                    className="group flex w-fit items-center gap-2 text-xs tracking-widest sm:text-sm"
                >
                    START A CONVERSATION
                    <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>
            </div>
        </motion.section>
    )
}
