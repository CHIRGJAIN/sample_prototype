import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

const instagramPosts = [
  "/luxury-jewelry-necklace-lifestyle.jpg",
  "/luxury-jewelry-ring-hand.jpg",
  "/luxury-jewelry-earrings-model.jpg",
  "/luxury-jewelry-bracelet-wrist.jpg",
  "/luxury-jewelry-display-boutique.jpg",
]

export function InstagramFeed() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Instagram className="h-6 w-6 text-accent" />
            <h2 className="font-serif text-3xl sm:text-4xl font-light">@lumiere.jewelry</h2>
          </div>
          <p className="text-muted-foreground text-lg text-pretty">
            Follow us for daily inspiration and behind-the-scenes moments
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {instagramPosts.map((post, index) => (
            <a
              key={index}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg bg-muted"
            >
              <img
                src={post || "/placeholder.svg"}
                alt={`Instagram post ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Instagram className="h-8 w-8 text-white" />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            <Instagram className="mr-2 h-4 w-4" />
            Follow Us
          </Button>
        </div>
      </div>
    </section>
  )
}
