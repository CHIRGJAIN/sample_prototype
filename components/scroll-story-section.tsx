"use client"
import { useInView } from "react-intersection-observer"

interface StoryPanel {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  video?: string
}

const storyPanels: StoryPanel[] = [
  {
    id: 1,
    title: "Our Beginning",
    subtitle: "Est. 2010",
    description:
      "Born from a passion for timeless elegance, Lumière began in a small atelier where master craftsmen dedicated themselves to creating jewelry that transcends generations.",
    image: "/luxury-jewelry-display-boutique.jpg",
  },
  {
    id: 2,
    title: "Craftsmanship",
    subtitle: "The Art of Perfection",
    description:
      "Each piece is meticulously handcrafted by artisans with decades of experience. We source only the finest materials, ensuring every detail meets our exacting standards of excellence.",
    image: "/luxury-jewelry-necklace-lifestyle.jpg",
  },
  {
    id: 3,
    title: "Ethical Sourcing",
    subtitle: "Responsibility & Beauty",
    description:
      "We believe luxury should never come at the cost of ethics. Our gemstones and precious metals are sourced from certified suppliers who share our commitment to sustainability and fair practices.",
    image: "/luxury-jewelry-ring-hand.jpg",
  },
  {
    id: 4,
    title: "Your Story",
    subtitle: "Moments That Matter",
    description:
      "Every piece of jewelry marks a moment in time—an engagement, an anniversary, a celebration of self. We're honored to be part of your most precious memories.",
    image: "/luxury-jewelry-earrings-model.jpg",
  },
]

function StoryPanelComponent({ panel, index }: { panel: StoryPanel; index: number }) {
  const { ref, inView } = useInView({
    threshold: 0.5,
    triggerOnce: false,
  })

  return (
    <div ref={ref} className="min-h-screen flex items-center justify-center relative">
      {/* Background Image */}
      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          inView ? "scale-100 opacity-100" : "scale-110 opacity-0"
        }`}
      >
        <img src={panel.image || "/placeholder.svg"} alt={panel.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`max-w-3xl mx-auto text-center space-y-6 transition-all duration-1000 delay-300 ${
            inView ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
          }`}
        >
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-widest text-white/80">{panel.subtitle}</p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-white text-balance">
              {panel.title}
            </h2>
          </div>
          <p className="text-lg sm:text-xl text-white/90 leading-relaxed text-pretty max-w-2xl mx-auto">
            {panel.description}
          </p>

          {/* Progress indicator */}
          <div className="flex items-center justify-center gap-2 pt-8">
            {storyPanels.map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${
                  i === index ? "w-12 bg-white" : "w-8 bg-white/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export function ScrollStorySection() {
  return (
    <section className="relative bg-black">
      {storyPanels.map((panel, index) => (
        <StoryPanelComponent key={panel.id} panel={panel} index={index} />
      ))}
    </section>
  )
}
