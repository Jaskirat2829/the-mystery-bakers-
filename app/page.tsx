import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import WhatsAppButton from "@/components/whatsapp-button"
import HeroSection from "@/components/home/hero-section"
import HighlightsSection from "@/components/home/highlights-section"
import FeaturedCakes from "@/components/home/featured-cakes"
import TestimonialsSection from "@/components/home/testimonials-section"
import InstagramSection from "@/components/home/instagram-section"
import CtaBanner from "@/components/home/cta-banner"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <HighlightsSection />
      <FeaturedCakes />
      <TestimonialsSection />
      <CtaBanner />
      <InstagramSection />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
