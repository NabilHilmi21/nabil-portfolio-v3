import ArticleAnalysisShell from "@/components/layout/article-analysis-shell"
import PageBreadcrumbs from "@/components/navigation/page-breadcrumbs"
import { routes } from "@/lib/routes"
import type { WorkAnalysisArticle } from "@/lib/work-analysis-data"

type WorkAnalysisArticlePageProps = {
    article: WorkAnalysisArticle
}

export default function WorkAnalysisArticlePage({
    article,
}: WorkAnalysisArticlePageProps) {
    return (
        <ArticleAnalysisShell>
            <article className="mx-auto max-w-6xl">
                <PageBreadcrumbs
                    backHref={article.backHref}
                    backLabel="Back to roadmap"
                    items={[
                        { label: "Home", href: routes.home },
                        { label: "Work", href: routes.work },
                        { label: article.section },
                    ]}
                />

                <header className="border-b pb-10">
                    <div className="flex flex-col gap-4 border-b py-6 text-xs uppercase tracking-[0.25em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                        <p>{article.kicker}</p>
                        <p>{article.section}</p>
                    </div>

                    <div className="grid gap-10 pt-10 lg:grid-cols-[1.35fr_0.65fr]">
                        <div className="space-y-8">
                            <h1 className="max-w-4xl font-heading text-5xl tracking-tight sm:text-6xl lg:text-7xl">
                                {article.title}
                            </h1>

                            <p className="max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">
                                {article.subtitle}
                            </p>
                        </div>

                        <aside className="h-fit border p-6">
                            <dl className="space-y-5 text-sm">
                                <div className="flex justify-between gap-6 border-b pb-4">
                                    <dt className="text-muted-foreground">Byline</dt>
                                    <dd className="text-right">{article.byline}</dd>
                                </div>
                                <div className="flex justify-between gap-6 border-b pb-4">
                                    <dt className="text-muted-foreground">Dateline</dt>
                                    <dd>{article.dateline}</dd>
                                </div>
                                <div className="flex justify-between gap-6 border-b pb-4">
                                    <dt className="text-muted-foreground">Date</dt>
                                    <dd>{article.date}</dd>
                                </div>
                                <div className="flex justify-between gap-6 border-b pb-4">
                                    <dt className="text-muted-foreground">Read</dt>
                                    <dd>{article.readTime}</dd>
                                </div>
                                <div className="flex justify-between gap-6">
                                    <dt className="text-muted-foreground">
                                        {article.statusLabel}
                                    </dt>
                                    <dd className="text-right">{article.statusValue}</dd>
                                </div>
                            </dl>
                        </aside>
                    </div>
                </header>

                <section className="grid gap-12 border-b py-12 lg:grid-cols-[0.75fr_1.25fr]">
                    <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                        Analysis
                    </p>

                    <p className="font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
                        {article.lead}
                    </p>
                </section>

                <section className="grid gap-4 border-b py-10 md:grid-cols-2 xl:grid-cols-4">
                    {article.principles.map((principle) => (
                        <div key={principle.title} className="border p-5">
                            <h2 className="font-heading text-2xl tracking-tight">
                                {principle.title}
                            </h2>
                            <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                {principle.body}
                            </p>
                        </div>
                    ))}
                </section>

                <div className="grid gap-12 py-14 lg:grid-cols-[0.78fr_1.22fr]">
                    <aside className="h-fit space-y-6 lg:sticky lg:top-28">
                        <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                Progress Notes
                            </p>
                            <h2 className="mt-4 font-heading text-4xl tracking-tight">
                                The current direction.
                            </h2>
                        </div>

                        <div className="divide-y border">
                            {article.specs.map((spec) => (
                                <div
                                    key={spec.label}
                                    className="grid gap-3 p-4 text-sm sm:grid-cols-[0.45fr_0.55fr]"
                                >
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                                            {spec.label}
                                        </p>
                                        <p className="mt-2 font-medium">{spec.value}</p>
                                    </div>
                                    <p className="leading-6 text-muted-foreground">
                                        {spec.note}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </aside>

                    <main className="space-y-14">
                        {/*
                            <blockquote className="border-l px-6 py-2">
                                <p className="font-heading text-3xl leading-tight tracking-tight sm:text-4xl">
                                    {article.pullQuote}
                                </p>
                            </blockquote>
                        */}

                        {article.sections.map((section) => (
                            <section key={section.title} className="border-b pb-12">
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                    {section.eyebrow}
                                </p>

                                <h2 className="mt-4 font-heading text-4xl tracking-tight sm:text-5xl">
                                    {section.title}
                                </h2>

                                <div className="mt-8 space-y-6 text-sm leading-8 text-muted-foreground sm:text-base">
                                    {section.body.map((paragraph) => (
                                        <p key={paragraph}>{paragraph}</p>
                                    ))}
                                </div>
                            </section>
                        ))}

                        <section className="border p-6 sm:p-8">
                            <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                Next Moves
                            </p>

                            <h2 className="mt-4 font-heading text-4xl tracking-tight sm:text-5xl">
                                How this project keeps becoming sharper.
                            </h2>

                            <ul className="mt-8 divide-y border text-sm text-muted-foreground">
                                {article.closingNotes.map((note) => (
                                    <li key={note} className="p-4 leading-7">
                                        {note}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    </main>
                </div>
            </article>
        </ArticleAnalysisShell>
    )
}
