"use client"

import { useInView } from "react-intersection-observer"

const timelineEvents = [
  {
    year: "2010",
    title: "The Foundation",
    description:
      "Lumière was founded with a vision to create jewelry that tells stories and celebrates life's precious moments.",
  },
  {
    year: "2013",
    title: "First Collection",
    description:
      "Launched our signature Eternal collection, featuring timeless designs that quickly became customer favorites.",
  },
  {
    year: "2016",
    title: "Global Expansion",
    description:
      "Opened boutiques in Paris, London, and New York, bringing our craftsmanship to discerning clients worldwide.",
  },
  {
    year: "2019",
    title: "Sustainability Commitment",
    description:
      "Achieved full certification for ethical sourcing, ensuring every piece reflects our values of responsibility.",
  },
  {
    year: "2022",
    title: "Innovation in Design",
    description:
      "Introduced AR try-on technology and 3D visualization, merging traditional craftsmanship with modern innovation.",
  },
  {
    year: "2025",
    title: "Looking Forward",
    description:
      "Continuing to push boundaries while honoring the timeless art of jewelry making for generations to come.",
  },
]

function TimelineEvent({ event, index }: { event: (typeof timelineEvents)[0]; index: number }) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  })

  const isEven = index % 2 === 0

  return (
    <div ref={ref} className="relative">
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center transition-all duration-1000 ${
          inView ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
        }`}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        {/* Year - Left on desktop */}
        <div className={`text-center lg:text-right ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          <div className="inline-block">
            <div className="font-serif text-6xl lg:text-8xl font-light text-accent/20">{event.year}</div>
          </div>
        </div>

        {/* Content - Right on desktop */}
        <div className={`space-y-3 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
          <h3 className="font-serif text-2xl lg:text-3xl font-light">{event.title}</h3>
          <p className="text-muted-foreground leading-relaxed">{event.description}</p>
        </div>
      </div>

      {/* Connector line */}
      {index < timelineEvents.length - 1 && (
        <div className="hidden lg:block absolute left-1/2 top-full h-24 w-px bg-border -translate-x-1/2" />
      )}
    </div>
  )
}

export function TimelineSection() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-4 text-balance">Our Journey</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty leading-relaxed">
            A timeline of milestones that shaped our commitment to excellence
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-16 lg:space-y-24">
          {timelineEvents.map((event, index) => (
            <TimelineEvent key={event.year} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
