import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { BreedGuideSection } from "@/components/breed-guide-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen w-[90vw] mx-auto bg-background">
      {/* <Header /> */}
      <main>
        <HeroSection />
        {/* <BreedGuideSection /> */}
        <ServicesSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  )
}
