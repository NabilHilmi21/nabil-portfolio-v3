import { motion } from "motion/react"
import { ease, fadeUp } from "@/lib/animation"

type WorkHeroProps = {
    capabilities: string[]
}

export default function WorkHero({ capabilities }: WorkHeroProps) {
    return (
        <motion.section
            initial="hidden"
            animate="visible"
            transition={{
                staggerChildren: 0.12,
                delayChildren: 0.1,
            }}
            className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.65fr]"
        >
            <div className="space-y-8">
                <motion.p
                    variants={fadeUp}
                    transition={{ duration: 0.9, ease }}
                    className="text-xs tracking-[0.25em] text-muted-foreground sm:text-sm"
                >
                    WORK ROADMAP
                </motion.p>

                <div className="max-w-4xl space-y-6">
                    <motion.h1
                        variants={fadeUp}
                        transition={{ duration: 1, ease }}
                        className="font-heading text-5xl tracking-tight sm:text-6xl lg:text-7xl"
                    >
                        A mapped archive of{" "}
                        <span className="italic">selected builds.</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        transition={{ duration: 1, ease }}
                        className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base"
                    >
                        Each stop marks a project, product decision, and frontend
                        system that moved from rough direction into a more polished
                        digital experience.
                    </motion.p>
                </div>
            </div>

            
        </motion.section>
    )
}
