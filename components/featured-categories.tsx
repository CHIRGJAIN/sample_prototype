import Link from "next/link"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Necklaces",
    description: "Elegant pieces that grace your neckline",
    image: "/luxury-gold-necklace-on-neutral-background.jpg",
    href: "/collections/necklaces",
  },
  {
    name: "Rings",
    description: "Symbols of love and commitment",
    image: "/luxury-diamond-ring-on-neutral-background.jpg",
    href: "/collections/rings",
  },
  {
    name: "Earrings",
    description: "Delicate accents for every occasion",
    image: "/luxury-pearl-earrings-on-neutral-background.jpg",
    href: "/collections/earrings",
  },
]

export function FeaturedCategories() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light mb-4 text-balance">
            Discover Our Collections
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty leading-relaxed">
            Each collection is thoughtfully curated to bring you the finest in luxury jewelry design
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href={category.href}
              className="group relative overflow-hidden rounded-lg bg-card hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-2xl font-light group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{category.description}</p>
                <div className="flex items-center text-accent text-sm font-medium pt-2">
                  <span>Explore</span>
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
