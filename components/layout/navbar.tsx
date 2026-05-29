"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "motion/react"
import { Menu, X, ArrowUpRight } from "lucide-react"

import { navLinks, siteBrand } from "../../lib/layout-data"
import { routes } from "@/lib/routes"

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <header className="fixed left-0 top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                <Link href={siteBrand.href} className="font-heading text-xl tracking-tight">
                    {siteBrand.name}
                </Link>

                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <Link
                    href={routes.contact}
                    className="group hidden items-center gap-2 text-sm tracking-widest md:flex"
                >
                    CONTACT
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </Link>

                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden"
                    aria-label="Toggle navigation menu"
                >
                    {open ? <X /> : <Menu />}
                </button>
            </nav>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="border-t bg-background px-6 py-6 md:hidden"
                    >
                        <div className="flex flex-col gap-5">
                           {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}
