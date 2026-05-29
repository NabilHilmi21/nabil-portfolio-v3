# Nabil Portfolio V3

A dark editorial portfolio for presenting frontend engineering, UI/UX design, selected work, and design analysis articles.

The site is designed as a structured personal archive: the homepage introduces the craft, the work page presents projects as an interactive roadmap, and each roadmap item can open a dedicated article-style analysis page.

## Design Concept

The portfolio is built around restraint, precision, and editorial rhythm.

- Dark gallery-like background
- White primary typography
- Muted blue-gray supporting text
- Thin borders instead of heavy containers
- Large spacing for a calm premium feel
- Serif display headings for editorial weight
- Mono interface text for technical precision
- Subtle hover states and controlled interactions

The visual direction avoids loud decoration. It relies on hierarchy, spacing, typography, and quiet motion to feel polished.

## Experience

The homepage acts as the main introduction: hero, featured work, about, expertise, timeline, and contact.

The work page turns projects into a roadmap. Each item has a clear stop, project summary, technology stack, and a link into a deeper analysis page.

The analysis pages use a news-article style layout with breadcrumbs, back navigation, and an openable work index drawer.

## Main Sections

- Home
- Featured Work
- Work Roadmap
- About
- Technical Expertise
- Development Timeline
- Contact
- Work Analysis Articles

## Routes

- `/`
- `/work`
- `/work/music-archives`
- `/work/risk-profiler`
- `/work/portofolio`
- `/work/frontend-experiments`

## Structure

```txt
app/          Route pages
components/   UI and layout sections
lib/          Content, route, animation, and project data
public/       Static assets
```

The codebase is organized around small route wrappers, feature-specific components, and centralized data files.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- Lucide React
- shadcn-compatible UI setup
