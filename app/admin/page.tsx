"use client"

import { useMemo, useState, type ReactNode } from "react"
import { Copy, Plus, Trash2 } from "lucide-react"

type WorkStatus = "on going" | "completed" | "on hold"

type AdminProjectForm = {
    id: string
    title: string
    status: WorkStatus
    description: string
    stack: string
}

type PrincipleForm = {
    title: string
    body: string
}

type SpecForm = {
    label: string
    value: string
    note: string
}

type SectionForm = {
    eyebrow: string
    title: string
    body: string
}

type AdminArticleForm = {
    slug: string
    projectId: string
    backHref: string
    kicker: string
    section: string
    title: string
    subtitle: string
    byline: string
    dateline: string
    date: string
    readTime: string
    lead: string
    statusLabel: string
    statusValue: string
    principles: PrincipleForm[]
    specs: SpecForm[]
    sections: SectionForm[]
    pullQuote: string
    closingNotes: string
}

type SelectOption = {
    value: string
    label: string
}

const statusOptions: SelectOption[] = [
    { value: "on going", label: "In Progress" },
    { value: "completed", label: "Completed" },
    { value: "on hold", label: "On Hold" },
]

const statusLabels: Record<WorkStatus, string> = {
    "on going": "In Progress",
    completed: "Completed",
    "on hold": "On Hold",
}

const initialProject: AdminProjectForm = {
    id: "05",
    title: "",
    status: "on going",
    description: "",
    stack: "Next.js\nTypeScript\nPostgreSQL",
}

const initialArticle: AdminArticleForm = {
    slug: "",
    projectId: "05",
    backHref: "/work#work-roadmap-05",
    kicker: "PROGRESS DOSSIER",
    section: "",
    title: "",
    subtitle: "",
    byline: "Work in progress by Nabil Hilmi",
    dateline: "West Java, Bandung",
    date: "In progress",
    readTime: "3 min read",
    lead: "",
    statusLabel: "Status",
    statusValue: "Ongoing study",
    principles: [
        {
            title: "",
            body: "",
        },
    ],
    specs: [
        {
            label: "State",
            value: "In progress",
            note: "",
        },
    ],
    sections: [
        {
            eyebrow: "01 / Concept",
            title: "",
            body: "",
        },
    ],
    pullQuote: "",
    closingNotes: "",
}

export default function AdminPage() {
    const [project, setProject] = useState(initialProject)
    const [article, setArticle] = useState(initialArticle)

    const stackItems = useMemo(
        () => splitLines(project.stack),
        [project.stack]
    )

    const generatedWorkProject = useMemo(
        () => ({
            id: project.id,
            title: project.title,
            status: project.status,
            description: project.description,
            stack: stackItems,
        }),
        [project, stackItems]
    )

    const generatedArticle = useMemo(
        () => ({
            slug: article.slug,
            projectId: article.projectId,
            backHref: article.backHref,
            kicker: article.kicker,
            section: article.section,
            title: article.title,
            subtitle: article.subtitle,
            byline: article.byline,
            dateline: article.dateline,
            date: article.date,
            readTime: article.readTime,
            lead: article.lead,
            statusLabel: article.statusLabel,
            statusValue: article.statusValue,
            principles: article.principles,
            specs: article.specs,
            sections: article.sections.map((section) => ({
                ...section,
                body: splitLines(section.body),
            })),
            pullQuote: article.pullQuote,
            closingNotes: splitLines(article.closingNotes),
        }),
        [article]
    )

    const generatedCode = useMemo(
        () => makeGeneratedCode(generatedWorkProject, generatedArticle),
        [generatedArticle, generatedWorkProject]
    )

    function updateProject<Field extends keyof AdminProjectForm>(
        field: Field,
        value: AdminProjectForm[Field]
    ) {
        setProject((current) => ({
            ...current,
            [field]: value,
        }))

        if (field === "id") {
            setArticle((current) => ({
                ...current,
                projectId: String(value),
                backHref: `/work#work-roadmap-${value}`,
            }))
        }
    }

    function updateArticle<Field extends keyof AdminArticleForm>(
        field: Field,
        value: AdminArticleForm[Field]
    ) {
        setArticle((current) => ({
            ...current,
            [field]: value,
        }))

    }

    return (
        <main className="min-h-screen bg-background px-5 py-8 text-foreground sm:px-8 lg:px-12">
            <div className="mx-auto max-w-7xl space-y-8">
                <header className="flex flex-col gap-6 border-b pb-8 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-4">
                        <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                            Admin
                        </p>
                        <div className="space-y-3">
                            <h1 className="font-heading text-5xl tracking-tight sm:text-6xl">
                                Add work project
                            </h1>
                            <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
                                Build one WorkProject entry and one WorkAnalysisArticle
                                entry using the same variables as the portfolio data files.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => navigator.clipboard.writeText(generatedCode)}
                        className="inline-flex w-fit items-center gap-3 border px-5 py-3 text-xs uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground"
                    >
                        <Copy className="size-4" />
                        Copy output
                    </button>
                </header>

                <div className="grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
                    <div className="space-y-8">
                        <FormPanel
                            eyebrow="work-data.ts"
                            title="Project card"
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <TextField
                                    label="id"
                                    value={project.id}
                                    onChange={(value) => updateProject("id", value)}
                                />
                                <SelectField
                                    label="status"
                                    value={project.status}
                                    options={statusOptions}
                                    onChange={(value) =>
                                        updateProject("status", value as WorkStatus)
                                    }
                                />
                            </div>

                            <TextField
                                label="title"
                                value={project.title}
                                onChange={(value) => updateProject("title", value)}
                            />
                            <TextareaField
                                label="description"
                                value={project.description}
                                onChange={(value) =>
                                    updateProject("description", value)
                                }
                                rows={4}
                            />
                            <TextareaField
                                label="stack"
                                value={project.stack}
                                onChange={(value) => updateProject("stack", value)}
                                rows={4}
                            />
                        </FormPanel>

                        <FormPanel
                            eyebrow="work-analysis-data.ts"
                            title="Analysis article"
                        >
                            <div className="grid gap-4 sm:grid-cols-2">
                                <TextField
                                    label="slug"
                                    value={article.slug}
                                    onChange={(value) => updateArticle("slug", value)}
                                />
                                <TextField
                                    label="projectId"
                                    value={article.projectId}
                                    onChange={(value) =>
                                        updateArticle("projectId", value)
                                    }
                                />
                                <TextField
                                    label="backHref"
                                    value={article.backHref}
                                    onChange={(value) =>
                                        updateArticle("backHref", value)
                                    }
                                />
                                <TextField
                                    label="kicker"
                                    value={article.kicker}
                                    onChange={(value) => updateArticle("kicker", value)}
                                />
                                <TextField
                                    label="section"
                                    value={article.section}
                                    onChange={(value) =>
                                        updateArticle("section", value)
                                    }
                                />
                                <TextField
                                    label="readTime"
                                    value={article.readTime}
                                    onChange={(value) =>
                                        updateArticle("readTime", value)
                                    }
                                />
                            </div>

                            <TextField
                                label="title"
                                value={article.title}
                                onChange={(value) => updateArticle("title", value)}
                            />
                            <TextareaField
                                label="subtitle"
                                value={article.subtitle}
                                onChange={(value) => updateArticle("subtitle", value)}
                                rows={3}
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <TextField
                                    label="byline"
                                    value={article.byline}
                                    onChange={(value) => updateArticle("byline", value)}
                                />
                                <TextField
                                    label="dateline"
                                    value={article.dateline}
                                    onChange={(value) =>
                                        updateArticle("dateline", value)
                                    }
                                />
                                <TextField
                                    label="date"
                                    value={article.date}
                                    onChange={(value) => updateArticle("date", value)}
                                />
                                <TextField
                                    label="statusLabel"
                                    value={article.statusLabel}
                                    onChange={(value) =>
                                        updateArticle("statusLabel", value)
                                    }
                                />
                                <TextField
                                    label="statusValue"
                                    value={article.statusValue}
                                    onChange={(value) =>
                                        updateArticle("statusValue", value)
                                    }
                                />
                            </div>

                            <TextareaField
                                label="lead"
                                value={article.lead}
                                onChange={(value) => updateArticle("lead", value)}
                                rows={5}
                            />

                            <Repeater
                                title="principles"
                                onAdd={() =>
                                    updateArticle("principles", [
                                        ...article.principles,
                                        { title: "", body: "" },
                                    ])
                                }
                            >
                                {article.principles.map((principle, index) => (
                                    <RepeaterItem
                                        key={index}
                                        label={`principle ${index + 1}`}
                                        onRemove={() =>
                                            updateArticle(
                                                "principles",
                                                article.principles.filter(
                                                    (_, itemIndex) =>
                                                        itemIndex !== index
                                                )
                                            )
                                        }
                                    >
                                        <TextField
                                            label="title"
                                            value={principle.title}
                                            onChange={(value) =>
                                                updatePrinciple(index, "title", value)
                                            }
                                        />
                                        <TextareaField
                                            label="body"
                                            value={principle.body}
                                            onChange={(value) =>
                                                updatePrinciple(index, "body", value)
                                            }
                                            rows={3}
                                        />
                                    </RepeaterItem>
                                ))}
                            </Repeater>

                            <Repeater
                                title="specs"
                                onAdd={() =>
                                    updateArticle("specs", [
                                        ...article.specs,
                                        { label: "", value: "", note: "" },
                                    ])
                                }
                            >
                                {article.specs.map((spec, index) => (
                                    <RepeaterItem
                                        key={index}
                                        label={`spec ${index + 1}`}
                                        onRemove={() =>
                                            updateArticle(
                                                "specs",
                                                article.specs.filter(
                                                    (_, itemIndex) =>
                                                        itemIndex !== index
                                                )
                                            )
                                        }
                                    >
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <TextField
                                                label="label"
                                                value={spec.label}
                                                onChange={(value) =>
                                                    updateSpec(index, "label", value)
                                                }
                                            />
                                            <TextField
                                                label="value"
                                                value={spec.value}
                                                onChange={(value) =>
                                                    updateSpec(index, "value", value)
                                                }
                                            />
                                        </div>
                                        <TextareaField
                                            label="note"
                                            value={spec.note}
                                            onChange={(value) =>
                                                updateSpec(index, "note", value)
                                            }
                                            rows={3}
                                        />
                                    </RepeaterItem>
                                ))}
                            </Repeater>

                            <Repeater
                                title="sections"
                                onAdd={() =>
                                    updateArticle("sections", [
                                        ...article.sections,
                                        { eyebrow: "", title: "", body: "" },
                                    ])
                                }
                            >
                                {article.sections.map((section, index) => (
                                    <RepeaterItem
                                        key={index}
                                        label={`section ${index + 1}`}
                                        onRemove={() =>
                                            updateArticle(
                                                "sections",
                                                article.sections.filter(
                                                    (_, itemIndex) =>
                                                        itemIndex !== index
                                                )
                                            )
                                        }
                                    >
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <TextField
                                                label="eyebrow"
                                                value={section.eyebrow}
                                                onChange={(value) =>
                                                    updateSection(
                                                        index,
                                                        "eyebrow",
                                                        value
                                                    )
                                                }
                                            />
                                            <TextField
                                                label="title"
                                                value={section.title}
                                                onChange={(value) =>
                                                    updateSection(
                                                        index,
                                                        "title",
                                                        value
                                                    )
                                                }
                                            />
                                        </div>
                                        <TextareaField
                                            label="body"
                                            value={section.body}
                                            onChange={(value) =>
                                                updateSection(index, "body", value)
                                            }
                                            rows={5}
                                        />
                                    </RepeaterItem>
                                ))}
                            </Repeater>

                            <TextareaField
                                label="pullQuote"
                                value={article.pullQuote}
                                onChange={(value) =>
                                    updateArticle("pullQuote", value)
                                }
                                rows={3}
                            />
                            <TextareaField
                                label="closingNotes"
                                value={article.closingNotes}
                                onChange={(value) =>
                                    updateArticle("closingNotes", value)
                                }
                                rows={5}
                            />
                        </FormPanel>
                    </div>

                    <aside className="space-y-8 xl:sticky xl:top-8 xl:h-fit">
                        <section className="border bg-background p-6">
                            <div>
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                    Preview
                                </p>
                                <h2 className="mt-4 font-heading text-4xl tracking-tight">
                                    {project.title || "Untitled project"}
                                </h2>
                            </div>

                            <div className="mt-8 space-y-5">
                                <div className="flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                                    <span className="border px-3 py-2">
                                        {project.id}
                                    </span>
                                    <span className="border px-3 py-2">
                                        {statusLabels[project.status]}
                                    </span>
                                </div>
                                <p className="text-sm leading-7 text-muted-foreground">
                                    {project.description ||
                                        "Project description preview."}
                                </p>

                                <div className="flex flex-wrap gap-2">
                                    {stackItems.map((tech) => (
                                        <span
                                            key={tech}
                                            className="border px-3 py-2 text-[11px] uppercase tracking-widest text-muted-foreground"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className="border bg-background">
                            <div className="border-b p-5">
                                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                                    Generated object
                                </p>
                            </div>
                            <pre className="max-h-[720px] overflow-auto p-5 text-xs leading-6 text-muted-foreground">
                                {generatedCode}
                            </pre>
                        </section>
                    </aside>
                </div>
            </div>
        </main>
    )

    function updatePrinciple<Field extends keyof PrincipleForm>(
        index: number,
        field: Field,
        value: PrincipleForm[Field]
    ) {
        updateArticle(
            "principles",
            article.principles.map((principle, itemIndex) =>
                itemIndex === index
                    ? {
                          ...principle,
                          [field]: value,
                      }
                    : principle
            )
        )
    }

    function updateSpec<Field extends keyof SpecForm>(
        index: number,
        field: Field,
        value: SpecForm[Field]
    ) {
        updateArticle(
            "specs",
            article.specs.map((spec, itemIndex) =>
                itemIndex === index
                    ? {
                          ...spec,
                          [field]: value,
                      }
                    : spec
            )
        )
    }

    function updateSection<Field extends keyof SectionForm>(
        index: number,
        field: Field,
        value: SectionForm[Field]
    ) {
        updateArticle(
            "sections",
            article.sections.map((section, itemIndex) =>
                itemIndex === index
                    ? {
                          ...section,
                          [field]: value,
                      }
                    : section
            )
        )
    }
}

function FormPanel({
    children,
    eyebrow,
    title,
}: {
    children: ReactNode
    eyebrow: string
    title: string
}) {
    return (
        <section className="border bg-background p-5 sm:p-6">
            <div className="border-b pb-5">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {eyebrow}
                </p>
                <h2 className="mt-3 font-heading text-3xl tracking-tight">
                    {title}
                </h2>
            </div>
            <div className="mt-6 space-y-5">{children}</div>
        </section>
    )
}

function TextField({
    label,
    onChange,
    value,
}: {
    label: string
    value: string
    onChange: (value: string) => void
}) {
    return (
        <label className="block space-y-2">
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {label}
            </span>
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full border bg-background px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-zinc-400"
            />
        </label>
    )
}

function TextareaField({
    label,
    onChange,
    rows,
    value,
}: {
    label: string
    value: string
    rows: number
    onChange: (value: string) => void
}) {
    return (
        <label className="block space-y-2">
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {label}
            </span>
            <textarea
                value={value}
                rows={rows}
                onChange={(event) => onChange(event.target.value)}
                className="w-full resize-y border bg-background px-4 py-3 text-sm leading-7 outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-zinc-400"
            />
        </label>
    )
}

function SelectField({
    label,
    onChange,
    options,
    value,
}: {
    label: string
    value: string
    options: (string | SelectOption)[]
    onChange: (value: string) => void
}) {
    return (
        <label className="block space-y-2">
            <span className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {label}
            </span>
            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className="w-full border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-zinc-400"
            >
                {options.map((option) => {
                    const value =
                        typeof option === "string" ? option : option.value
                    const label =
                        typeof option === "string" ? option : option.label

                    return (
                    <option key={value} value={value}>
                        {label}
                    </option>
                    )
                })}
            </select>
        </label>
    )
}

function Repeater({
    children,
    onAdd,
    title,
}: {
    children: ReactNode
    title: string
    onAdd: () => void
}) {
    return (
        <section className="space-y-4 border p-4">
            <div className="flex items-center justify-between gap-4">
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    {title}
                </p>
                <button
                    type="button"
                    onClick={onAdd}
                    className="inline-flex items-center gap-2 border px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
                >
                    <Plus className="size-3.5" />
                    Add
                </button>
            </div>
            <div className="space-y-4">{children}</div>
        </section>
    )
}

function RepeaterItem({
    children,
    label,
    onRemove,
}: {
    children: ReactNode
    label: string
    onRemove: () => void
}) {
    return (
        <div className="space-y-4 border p-4">
            <div className="flex items-center justify-between gap-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                    {label}
                </p>
                <button
                    type="button"
                    onClick={onRemove}
                    className="border p-2 text-muted-foreground transition-colors hover:text-foreground"
                    aria-label={`Remove ${label}`}
                >
                    <Trash2 className="size-4" />
                </button>
            </div>
            {children}
        </div>
    )
}

function splitLines(value: string) {
    return value
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
}

function makeGeneratedCode(
    project: ReturnType<typeof buildProjectOutput>,
    article: ReturnType<typeof buildArticleOutput>
) {
    return `// work-data.ts
${JSON.stringify(buildProjectOutput(project), null, 4)}

// work-analysis-data.ts
${JSON.stringify(buildArticleOutput(article), null, 4)}`
}

function buildProjectOutput(project: {
    id: string
    title: string
    status: WorkStatus
    description: string
    stack: string[]
}) {
    return project
}

function buildArticleOutput(article: {
    slug: string
    projectId: string
    backHref: string
    kicker: string
    section: string
    title: string
    subtitle: string
    byline: string
    dateline: string
    date: string
    readTime: string
    lead: string
    statusLabel: string
    statusValue: string
    principles: PrincipleForm[]
    specs: SpecForm[]
    sections: {
        eyebrow: string
        title: string
        body: string[]
    }[]
    pullQuote: string
    closingNotes: string[]
}) {
    return article
}
