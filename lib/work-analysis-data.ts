import {
    portfolioArticleLead,
    portfolioArticleMeta,
    portfolioArticleSections,
    portfolioClosingNotes,
    portfolioDesignPrinciples,
    portfolioDesignSpecs,
    portfolioPullQuote,
} from "./portfolio-design-data"
import { routes } from "./routes"

export type WorkAnalysisArticle = {
    slug:
        | "music-archives"
        | "risk-profiler"
        | "portfolio-design"
        | "frontend-experiments"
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
    principles: {
        title: string
        body: string
    }[]
    specs: {
        label: string
        value: string
        note: string
    }[]
    sections: {
        eyebrow: string
        title: string
        body: string[]
    }[]
    pullQuote: string
    closingNotes: string[]
}

export const workAnalysisArticles: Record<
    WorkAnalysisArticle["slug"],
    WorkAnalysisArticle
> = {
    "music-archives": {
        slug: "music-archives",
        projectId: "01",
        backHref: routes.workRoadmapItem("01"),
        kicker: "PROGRESS DOSSIER",
        section: "Music Archives",
        title: "A music archive shaped like a private collection",
        subtitle:
            "An ongoing design analysis for a calm music management product, built around catalog clarity, quiet metadata, and a polished archival rhythm.",
        byline: "Work in progress by Nabil Hilmi",
        dateline: "West Java, Bandung",
        date: "In refinement",
        readTime: "4 min read",
        lead:
            "Music Archives is being treated less like a dashboard and more like a private listening room: organized, quiet, and precise. The design direction favors careful taxonomy, soft hierarchy, and a sense of possession over spectacle.",
        statusLabel: "Status",
        statusValue: "Ongoing archive study",
        principles: [
            {
                title: "Library over feed",
                body:
                    "The experience should feel collected instead of streamed. Lists, metadata, and detail views need to communicate care, permanence, and memory.",
            },
            {
                title: "Editorial metadata",
                body:
                    "Artist, album, year, and genre should read like catalog notes, not database leftovers. The interface earns its premium feeling through restraint.",
            },
            {
                title: "Quiet discovery",
                body:
                    "Filtering and browsing should feel smooth and deliberate, with transitions that help the user stay oriented inside the archive.",
            },
        ],
        specs: [
            {
                label: "State",
                value: "In progress",
                note: "The product language is still being refined around archive behavior and collection browsing.",
            },
            {
                label: "Tone",
                value: "Private library",
                note: "The intended mood is calm, personal, and curated rather than loud or commercial.",
            },
            {
                label: "Surface",
                value: "Dark editorial",
                note: "The portfolio's dark system suits a music archive because it lets album and metadata surfaces feel intimate.",
            },
            {
                label: "Motion",
                value: "Soft reveal",
                note: "Transitions should feel like opening a drawer or revealing a record sleeve, not launching an app panel.",
            },
        ],
        sections: [
            {
                eyebrow: "01 / Concept",
                title: "The product behaves like an archive",
                body: [
                    "The strongest concept is not music playback, but preservation. The interface can make tracks, artists, and albums feel like stored artifacts with context.",
                    "That means the design should privilege ordered views, readable metadata, and confident empty space. The archive should feel expensive because it is disciplined.",
                ],
            },
            {
                eyebrow: "02 / Interface",
                title: "Precision without coldness",
                body: [
                    "A mono interface can organize the data, while serif moments can give titles and collection names an editorial quality.",
                    "The card system should avoid decorative excess. Thin borders, compact labels, and generous spacing are enough to make the archive feel intentional.",
                ],
            },
            {
                eyebrow: "03 / Next",
                title: "The unfinished luxury",
                body: [
                    "The ongoing work is in the relationship between browsing and detail. The product needs to feel fast, but never rushed.",
                    "The next level is a refined object model: playlists, albums, artists, and tags should each have a distinct but related visual treatment.",
                ],
            },
        ],
        pullQuote:
            "The luxury of Music Archives is not decoration; it is the feeling that every track has a place.",
        closingNotes: [
            "Keep metadata readable before adding visual effects.",
            "Use motion to reveal context, not to entertain.",
            "Let dark surfaces make the archive feel private and collected.",
            "Protect spacing around titles and tags.",
        ],
    },
    "risk-profiler": {
        slug: "risk-profiler",
        projectId: "02",
        backHref: routes.workRoadmapItem("02"),
        kicker: "PROGRESS DOSSIER",
        section: "Risk Profiler",
        title: "A risk interface that speaks with restraint",
        subtitle:
            "An ongoing design direction for a decision-support product, where clarity, hierarchy, and trust matter more than visual drama.",
        byline: "Work in progress by Night Aspect Team",
        dateline: "West Java, Bandung",
        date: "In progress",
        readTime: "4 min read",
        lead:
            "Risk Profiler is being shaped as a calm analytical surface. The product has to make risk feel understandable without making it feel casual, and serious without making it feel intimidating.",
        statusLabel: "Status",
        statusValue: "Ongoing intelligence layer",
        principles: [
            {
                title: "Trust before decoration",
                body:
                    "A risk product needs composure. The UI should avoid exaggerated colors and lean on clear ordering, plain language, and confident spacing.",
            },
            {
                title: "Signals, not noise",
                body:
                    "Each metric should have a job. The interface should make the next decision easier, not simply display more information.",
            },
            {
                title: "Readable severity",
                body:
                    "Status and risk levels need hierarchy, but the system should stay elegant. Severity can be expressed through placement, labels, and contrast.",
            },
        ],
        specs: [
            {
                label: "State",
                value: "In progress",
                note: "The analytical model and presentation layer are still being shaped together.",
            },
            {
                label: "Tone",
                value: "Quiet authority",
                note: "The interface should feel like a trusted report, not an alarm panel.",
            },
            {
                label: "Layout",
                value: "Structured evidence",
                note: "Panels, summaries, and comparisons should build a chain of reasoning.",
            },
            {
                label: "Motion",
                value: "Measured",
                note: "Motion should guide attention between states and never imply instability.",
            },
        ],
        sections: [
            {
                eyebrow: "01 / Concept",
                title: "Risk needs calm presentation",
                body: [
                    "The product is about helping users understand exposure and uncertainty. The design should therefore reduce panic and increase comprehension.",
                    "This means charts, scores, and summaries should sit inside a hierarchy that feels editorial, not crowded.",
                ],
            },
            {
                eyebrow: "02 / Interface",
                title: "Data should feel explained",
                body: [
                    "A strong version of Risk Profiler does not just show a score. It explains why the score exists and what the user should inspect next.",
                    "The visual system should make room for small notes, plain-language summaries, and priority ordering.",
                ],
            },
            {
                eyebrow: "03 / Next",
                title: "The next luxury is confidence",
                body: [
                    "The unfinished work is confidence design: making every status, insight, and recommendation feel traceable.",
                    "The product becomes premium when it feels accountable. Nothing should look arbitrary.",
                ],
            },
        ],
        pullQuote:
            "Risk Profiler should feel less like a warning light and more like a composed analyst at the table.",
        closingNotes: [
            "Avoid color overload when expressing severity.",
            "Let hierarchy carry urgency before adding visual emphasis.",
            "Use concise explanations beside every important signal.",
            "Keep motion subtle and confidence-building.",
        ],
    },
    "portfolio-design": {
        slug: "portfolio-design",
        projectId: "03",
        backHref: routes.workRoadmapItem("03"),
        kicker: portfolioArticleMeta.kicker,
        section: "Portfolio Design",
        title: portfolioArticleMeta.title,
        subtitle: portfolioArticleMeta.subtitle,
        byline: portfolioArticleMeta.byline,
        dateline: portfolioArticleMeta.dateline,
        date: portfolioArticleMeta.date,
        readTime: portfolioArticleMeta.readTime,
        lead: portfolioArticleLead,
        statusLabel: "Status",
        statusValue: "Published design analysis",
        principles: portfolioDesignPrinciples,
        specs: portfolioDesignSpecs,
        sections: portfolioArticleSections,
        pullQuote: portfolioPullQuote,
        closingNotes: portfolioClosingNotes,
    },
    "frontend-experiments": {
        slug: "frontend-experiments",
        projectId: "04",
        backHref: routes.workRoadmapItem("04"),
        kicker: "PROGRESS DOSSIER",
        section: "Frontend Experiments",
        title: "A laboratory for polished interaction details",
        subtitle:
            "An ongoing collection of interface studies, motion tests, and responsive layout experiments designed to sharpen taste and execution.",
        byline: "Work in progress by Nabil Hilmi",
        dateline: "West Java, Bandung",
        date: "Always evolving",
        readTime: "3 min read",
        lead:
            "Frontend Experiments is the atelier of the portfolio: a place for small studies that may not be products yet, but carry the craft forward. Its luxury is iteration.",
        statusLabel: "Status",
        statusValue: "Permanent study room",
        principles: [
            {
                title: "Small details compound",
                body:
                    "Each experiment should refine one thing: spacing, hover state, focus rhythm, responsive behavior, or motion timing.",
            },
            {
                title: "Taste through repetition",
                body:
                    "The value is not a single finished artifact. It is the accumulation of decisions that make future products feel sharper.",
            },
            {
                title: "Prototype with elegance",
                body:
                    "Even experiments can feel premium when they are framed with care and edited down to the essential interaction.",
            },
        ],
        specs: [
            {
                label: "State",
                value: "Ongoing",
                note: "This work is intentionally never final; it remains a controlled place to test interface ideas.",
            },
            {
                label: "Tone",
                value: "Atelier",
                note: "The mood is a private workshop for craft, not a public component dump.",
            },
            {
                label: "Focus",
                value: "Micro-interaction",
                note: "Hover, reveal, timing, and layout decisions are the primary material.",
            },
            {
                label: "Output",
                value: "Reusable instincts",
                note: "The important result is stronger taste that can be carried into real product work.",
            },
        ],
        sections: [
            {
                eyebrow: "01 / Concept",
                title: "The workshop behind the finished surface",
                body: [
                    "Not every valuable piece of work needs to be a full product. Some work exists to improve the hand, the eye, and the timing.",
                    "This section can become a visible proof of craft: the place where the design system learns new moves before they become part of a larger interface.",
                ],
            },
            {
                eyebrow: "02 / Interface",
                title: "Experimentation still needs rules",
                body: [
                    "A lab can become messy quickly, so the same visual discipline applies: dark surface, thin borders, tight labels, and generous spacing.",
                    "That constraint makes each experiment easier to compare. The frame stays stable while the interaction changes.",
                ],
            },
            {
                eyebrow: "03 / Next",
                title: "The next step is curation",
                body: [
                    "The future version should not show everything. It should show the experiments that taught the most.",
                    "A luxurious experiment archive is edited, not exhaustive.",
                ],
            },
        ],
        pullQuote:
            "Frontend Experiments is where polish is rehearsed before it becomes product language.",
        closingNotes: [
            "Keep experiments small and named clearly.",
            "Record what each interaction is testing.",
            "Reuse the same visual frame for comparison.",
            "Promote only the strongest studies into product pages.",
        ],
    },
}
