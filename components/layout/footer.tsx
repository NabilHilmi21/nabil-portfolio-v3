import { ArrowUpRight } from "lucide-react"

import { footerCopyright, footerLinks, siteBrand } from "../../lib/layout-data"

export default function Footer() {
    return (
        <footer className="border-t">
            <div className="mx-auto max-w-7xl space-y-10 px-6 py-10">
                <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <h2 className="font-heading text-3xl">{siteBrand.name}</h2>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                            {siteBrand.description}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                        {footerLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>{footerCopyright}</p>

                    <a
                        href="#top"
                        className="group flex w-fit items-center gap-2"
                    >
                        BACK TO TOP
                        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </a>
                </div>
            </div>
        </footer>
    )
}
