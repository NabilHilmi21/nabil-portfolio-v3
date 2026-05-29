import WorkAnalysisArticlePage from "@/components/work/work-analysis-article"
import { workAnalysisArticles } from "@/lib/work-analysis-data"

export default function PortfolioDesignAnalysisPage() {
    return (
        <WorkAnalysisArticlePage article={workAnalysisArticles["portfolio-design"]} />
    )
}
