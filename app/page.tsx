import Navbar from '@/components/navbar'
import HeroCarousel from '@/components/home/hero-carousel'
import ProductCards from '@/components/home/product-cards'
import Features from '@/components/home/features'
import Certifications from '@/components/home/certifications'
import CTASection from '@/components/home/cta-section'

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroCarousel />
      <ProductCards />
      <Features />
      <Certifications />
      <CTASection />
    </main>
  )
}