import AboutIntro from "../about/about-intro"
import AboutCards from "../about/about-cards"
import AboutTimeline from "../about/about-timeline"

export default function About(){
    return (
        <div className="space-y-32">
            <AboutIntro />        
            <AboutCards />
            <AboutTimeline />
        </div>
       
    )
}