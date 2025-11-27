import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 px-4 pt-16">
      <HeroSection />
      <FeaturesSection />
      <div className="mt-32">
        <TestimonialsSection />
      </div>
      <div className="mt-32">
        <Footer />
      </div>
    </main>
  )
}
