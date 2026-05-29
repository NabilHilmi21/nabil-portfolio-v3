export const portfolioArticleMeta = {
    kicker: "DESIGN FILE",
    section: "Portfolio System",
    title: "The quiet architecture behind this portfolio",
    subtitle:
        "A close reading of the typography, spacing, color, motion, and interaction rules that make the site feel precise, premium, and deliberately restrained.",
    byline: "Design analysis by Nabil Hilmi",
    dateline: "West Java, Bandung",
    date: "May 29, 2026",
    readTime: "6 min read",
}

export const portfolioArticleLead =
    "This portfolio is built like a technical editorial product: dark, narrow in color, generous in space, and exact in motion. It avoids decorative noise and lets hierarchy, borders, rhythm, and typography carry the identity."

export const portfolioDesignPrinciples = [
    {
        title: "Restraint as a premium signal",
        body:
            "The system uses very few colors and almost no decorative surface treatment. Premium feeling comes from contrast, whitespace, thin borders, and controlled motion rather than saturated gradients or visual clutter.",
    },
    {
        title: "Engineering language in the interface",
        body:
            "The dominant mono typography makes the site feel technical and precise. It supports the portfolio's positioning as frontend engineering and UI design rather than a purely visual showcase.",
    },
    {
        title: "Editorial hierarchy",
        body:
            "Large serif headings create the main emotional rhythm, while small uppercase labels act like newspaper section markers. The result is calm, serious, and easy to scan.",
    },
    {
        title: "Motion with discipline",
        body:
            "Animations reveal information through blur, opacity, and slight vertical movement. Hover states lift cards just enough to show responsiveness without making the interface feel playful.",
    },
]

export const portfolioDesignSpecs = [
    {
        label: "Background",
        value: "#121212",
        note: "The page base is nearly black, which gives the entire portfolio a gallery-like atmosphere.",
    },
    {
        label: "Foreground",
        value: "#ffffff",
        note: "White is reserved for primary text and decisive interface states.",
    },
    {
        label: "Muted text",
        value: "#94a3b8",
        note: "A blue-gray secondary tone softens descriptions, metadata, and supporting labels.",
    },
    {
        label: "Borders",
        value: "rgba(255, 255, 255, 0.1)",
        note: "Thin low-contrast borders create structure without heavy containers.",
    },
    {
        label: "Heading font",
        value: "EB Garamond",
        note: "The serif display face brings editorial contrast and a premium voice.",
    },
    {
        label: "Interface font",
        value: "Geist Mono",
        note: "The mono interface type reinforces precision, systems thinking, and code-adjacent craft.",
    },
    {
        label: "Primary ease",
        value: "[0.22, 1, 0.36, 1]",
        note: "The motion curve gives entrances a polished, decelerated finish.",
    },
    {
        label: "Main shell",
        value: "max-w-[1500px]",
        note: "A wide but bounded canvas gives sections room to breathe while staying composed.",
    },
]

export const portfolioArticleSections = [
    {
        eyebrow: "01 / Typography",
        title: "A serif headline over a mono machine",
        body: [
            "The heading system uses EB Garamond for large titles such as the hero, about intro, roadmap, and section headers. This gives the site an editorial voice and keeps the work from feeling too cold.",
            "The body and interface language lean heavily on Geist Mono. Small uppercase labels, button text, timeline numbers, and navigation all use wide tracking and compact sizing. That creates a sense of technical order: everything feels cataloged, labeled, and intentional.",
        ],
    },
    {
        eyebrow: "02 / Scale",
        title: "Large ideas, small labels",
        body: [
            "The type scale creates strong contrast. Hero and roadmap headlines climb from text-4xl through text-7xl, while labels sit around text-xs and text-sm. This gives the page a clear reading path: headline first, metadata second, paragraph last.",
            "Spacing follows the same idea. Sections use wide vertical gaps, often space-y-32 or space-y-64 in the shell, while inner controls stay compact. The large pauses make each section feel like a standalone spread.",
        ],
    },
    {
        eyebrow: "03 / Color",
        title: "A monochrome system with blue-gray air",
        body: [
            "The palette is centered on #121212, white, and blue-gray muted text. The few supporting surfaces use dark slate values, but the site never becomes a one-note blue interface because white contrast and serif type keep it editorial.",
            "Borders are intentionally quiet. The rgba white border at 10 percent opacity creates a grid, not a cage. It makes cards, timelines, nav, and footer feel related without making them heavy.",
        ],
    },
    {
        eyebrow: "04 / Layout",
        title: "Roadmaps, grids, and framed evidence",
        body: [
            "The layout language is structured: fixed nav, bounded shell, large vertical sections, split grids, alternating roadmap cards, and repeated bordered panels. It feels like a system of evidence rather than a scrapbook.",
            "Cards are mostly square-edged and utilitarian. Circular shapes are reserved for icons, orbit visuals, and roadmap nodes, so roundness becomes a functional signal instead of decoration.",
        ],
    },
    {
        eyebrow: "05 / Motion",
        title: "The site moves like it is focusing",
        body: [
            "The standard reveal animation combines opacity, vertical movement, and blur. Elements do not just appear; they resolve into focus. That supports the portfolio's language of precision.",
            "Hover motion is restrained: cards lift by a few pixels, arrows rotate or drift, and subtle glows appear only on interaction. The motion says the interface is alive, but still composed.",
        ],
    },
]

export const portfolioPullQuote =
    "The portfolio's strongest design decision is restraint: it treats whitespace, typography, and motion as the brand."

export const portfolioClosingNotes = [
    "Keep the dark editorial system as the base identity.",
    "Use EB Garamond only when a section needs emotional weight.",
    "Use mono text for labels, metadata, controls, and structural language.",
    "Protect the generous vertical spacing because it is a major part of the premium feeling.",
    "Add color sparingly, only when it carries meaning or state.",
]
