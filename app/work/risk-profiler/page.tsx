import WorkAnalysisArticlePage from "@/components/work/work-analysis-article"
import { workAnalysisArticles } from "@/lib/work-analysis-data"

export default function RiskProfilerAnalysisPage() {
    return (
        <WorkAnalysisArticlePage article={workAnalysisArticles["risk-profiler"]} />
    )
}
