import Link from "next/link"
import { ArrowRight } from "lucide-react"

const relatedProducts = [
  {
    id: 1,
    name: "Eternal Band",
    price: 2499,
    image: "/luxury-diamond-ring-on-neutral-background.jpg",
    href: "/product/eternal-band",
  },
  {
    id: 2,
    name: "Celestial Necklace",
    price: 3299,
    image: "/luxury-gold-necklace-on-neutral-background.jpg",
    href: "/product/celestial-necklace",
  },
  {
    id: 3,
    name: "Pearl Drop Earrings",
    price: 1899,
    image: "/luxury-pearl-earrings-on-neutral-background.jpg",
    href: "/product/pearl-drop-earrings",
  },
  {
    id: 4,
    name: "Infinity Bracelet",
    price: 2199,
    image: "/luxury-jewelry-bracelet-wrist.jpg",
    href: "/product/infinity-bracelet",
  },
]

export function RelatedProducts() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-3xl lg:text-4xl font-light">You May Also Like</h2>
          <Link
            href="/shop"
            className="text-sm uppercase tracking-wider hover:text-accent transition-colors flex items-center gap-2"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {relatedProducts.map((product) => (
            <Link key={product.id} href={product.href} className="group space-y-3">
              <div className="aspect-square overflow-hidden rounded-lg bg-secondary">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-medium group-hover:text-accent transition-colors">{product.name}</h3>
                <p className="text-sm text-muted-foreground">${product.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
