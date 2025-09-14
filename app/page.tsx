import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProductsSection } from "@/components/products-section"
import { QualitySection } from "@/components/quality-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen relative">
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-emerald-50/20 to-transparent pointer-events-none z-0"></div>
      <div className="relative z-10">
        <Navigation />
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <QualitySection />
        <ContactSection />
        <Footer />
      </div>
    </main>
  )
}
