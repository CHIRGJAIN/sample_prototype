import { Navigation } from "@/components/navigation"
import { ParallaxHero } from "@/components/parallax-hero"
import { ScrollStorySection } from "@/components/scroll-story-section"
import { TimelineSection } from "@/components/timeline-section"
import { CraftsmanShowcase } from "@/components/craftsman-showcase"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function StoryPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <ParallaxHero title="Our Story" subtitle="A Legacy of Excellence" image="/luxury-jewelry-display-boutique.jpg" />
      <ScrollStorySection />
      <TimelineSection />
      <CraftsmanShowcase />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
