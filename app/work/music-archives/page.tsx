import WorkAnalysisArticlePage from "@/components/work/work-analysis-article"
import { workAnalysisArticles } from "@/lib/work-analysis-data"

export default function MusicArchivesAnalysisPage() {
    return (
        <WorkAnalysisArticlePage article={workAnalysisArticles["music-archives"]} />
    )
}
