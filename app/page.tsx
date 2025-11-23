"use client"

import Header from "@/components/header"
import Hero from "@/components/hero"
import CategoryHighlights from "@/components/category-highlights"
import NewArrivals from "@/components/new-arrivals"
import FeaturedCollection from "@/components/featured-collection"
import Lookbook from "@/components/lookbook"
import SustainabilitySection from "@/components/sustainability-section"
import Testimonials from "@/components/testimonials"
import Newsletter from "@/components/newsletter"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <CategoryHighlights />
      <NewArrivals />
      <FeaturedCollection />
      <Lookbook />
      <SustainabilitySection />
      <Testimonials />
      <Newsletter />
      <Footer />
    </main>
  )
}
