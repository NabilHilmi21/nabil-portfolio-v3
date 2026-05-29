import WorkAnalysisArticlePage from "@/components/work/work-analysis-article"
import { workAnalysisArticles } from "@/lib/work-analysis-data"

export default function FrontendExperimentsAnalysisPage() {
    return (
        <WorkAnalysisArticlePage
            article={workAnalysisArticles["frontend-experiments"]}
        />
    )
}
