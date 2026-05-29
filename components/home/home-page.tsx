import About from "./about"
import ContactSection from "./contact"
import FeaturedWorks from "./featured-works"
import Hero from "./hero"

export default function HomePage() {
    return (
        <>
            <section id="hero">
                <Hero />
            </section>

            <section id="work">
                <FeaturedWorks />
            </section>

            <section id="about">
                <About />
            </section>

            <section id="contact">
                <ContactSection />
            </section>
        </>
    )
}
