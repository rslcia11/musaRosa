import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import MissionVision from "@/components/mission-vision"
import Services from "@/components/services"
import OurWork from "@/components/our-work"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <MissionVision />
      <Services />
      <OurWork />
      <Contact />
      <Footer />
    </main>
  )
}
