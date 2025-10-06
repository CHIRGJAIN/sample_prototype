"use client"

import { useInView } from "react-intersection-observer"
import { Award, Heart, Sparkles, Users } from "lucide-react"

const values = [
  {
    icon: Sparkles,
    title: "Excellence",
    description: "Every piece is crafted to perfection, meeting the highest standards of quality and artistry.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "Our artisans pour their heart into every creation, ensuring each piece tells a unique story.",
  },
  {
    icon: Award,
    title: "Heritage",
    description: "Techniques passed down through generations, combined with modern innovation and design.",
  },
  {
    icon: Users,
    title: "Community",
    description: "Supporting local artisans and ethical practices that benefit communities worldwide.",
  },
]

export function CraftsmanShowcase() {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  })

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div
            ref={ref}
            className={`relative aspect-square lg:aspect-auto lg:h-[600px] rounded-lg overflow-hidden transition-all duration-1000 ${
              inView ? "translate-x-0 opacity-100" : "-translate-x-20 opacity-0"
            }`}
          >
            <img
              src="/luxury-jewelry-display-boutique.jpg"
              alt="Master craftsman at work"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Overlay Stats */}
            <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-white">
                <div className="font-serif text-3xl font-light">15+</div>
                <div className="text-sm text-white/80">Years Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 text-white">
                <div className="font-serif text-3xl font-light">50+</div>
                <div className="text-sm text-white/80">Master Artisans</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              inView ? "translate-x-0 opacity-100" : "translate-x-20 opacity-0"
            }`}
          >
            <div className="space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-balance">
                Crafted with Devotion
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed text-pretty">
                Behind every piece of Lumière jewelry is a master craftsman who has dedicated their life to the art of
                jewelry making. Their expertise, combined with our commitment to excellence, ensures that each creation
                is truly extraordinary.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <div
                    key={value.title}
                    className="space-y-2 transition-all duration-500"
                    style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                  >
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="font-medium">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
