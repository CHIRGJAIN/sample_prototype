"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"

const testimonials = [
  {
    quote: "Exquisite craftsmanship and timeless design. Each piece feels like a work of art.",
    author: "Sarah Mitchell",
    role: "Collector",
    image: "/elegant-woman-portrait.png",
  },
  {
    quote: "The attention to detail is remarkable. I receive compliments every time I wear my necklace.",
    author: "Emily Chen",
    role: "Designer",
    image: "/professional-woman-portrait.png",
  },
  {
    quote: "Luxury redefined. The quality and elegance exceeded all my expectations.",
    author: "Isabella Rodriguez",
    role: "Entrepreneur",
    image: "/confident-businesswoman.png",
  },
]

export function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section className="py-16 lg:py-24 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <Quote className="h-12 w-12 text-accent mx-auto mb-8 opacity-50" />

          <blockquote className="space-y-8">
            <p className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light italic text-balance leading-relaxed">
              "{current.quote}"
            </p>

            <div className="flex flex-col items-center gap-4">
              <img
                src={current.image || "/placeholder.svg"}
                alt={current.author}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <div className="font-medium">{current.author}</div>
                <div className="text-sm text-muted-foreground">{current.role}</div>
              </div>
            </div>
          </blockquote>

          <div className="flex items-center justify-center gap-4 mt-8">
            <Button variant="outline" size="icon" onClick={prev} className="rounded-full bg-transparent">
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === currentIndex ? "w-8 bg-accent" : "w-2 bg-muted hover:bg-muted-foreground/50"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button variant="outline" size="icon" onClick={next} className="rounded-full bg-transparent">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
