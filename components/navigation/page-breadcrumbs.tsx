import Link from "next/link"
import { ArrowLeft } from "lucide-react"

type BreadcrumbItem = {
    label: string
    href?: string
}

type PageBreadcrumbsProps = {
    backHref: string
    backLabel: string
    items: BreadcrumbItem[]
}

export default function PageBreadcrumbs({
    backHref,
    backLabel,
    items,
}: PageBreadcrumbsProps) {
    return (
        <nav
            aria-label="Breadcrumb"
            className="flex flex-col gap-4 border-b pb-6 text-xs uppercase tracking-[0.25em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
            <Link
                href={backHref}
                className="group flex w-fit items-center gap-2 transition-colors hover:text-foreground"
            >
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                {backLabel}
            </Link>

            <ol className="flex flex-wrap items-center gap-2">
                {items.map((item, index) => {
                    const isLast = index === items.length - 1

                    return (
                        <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                            {index > 0 ? <span>/</span> : null}
                            {item.href && !isLast ? (
                                <Link
                                    href={item.href}
                                    className="transition-colors hover:text-foreground"
                                >
                                    {item.label}
                                </Link>
                            ) : (
                                <span className={isLast ? "text-foreground" : undefined}>
                                    {item.label}
                                </span>
                            )}
                        </li>
                    )
                })}
            </ol>
        </nav>
    )
}
