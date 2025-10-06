import { Navigation } from "@/components/navigation"
import { Hero3D } from "@/components/hero-3d"
import { FeaturedCategories } from "@/components/featured-categories"
import { TestimonialSection } from "@/components/testimonial-section"
import { InstagramFeed } from "@/components/instagram-feed"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <Hero3D />
      <FeaturedCategories />
      <TestimonialSection />
      <InstagramFeed />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
