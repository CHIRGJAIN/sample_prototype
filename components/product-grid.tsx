"use client"

import { useState } from "react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ProductViewer3D } from "@/components/product-viewer-3d"

interface Product {
  id: number
  name: string
  price: number
  image: string
  hoverImage?: string
  category: string
  material: string
  isNew?: boolean
  isBestseller?: boolean
  href: string
}

const products: Product[] = [
  {
    id: 1,
    name: "Radiant Solitaire Ring",
    price: 4299,
    image: "/luxury-diamond-ring-on-neutral-background.jpg",
    category: "Rings",
    material: "18k White Gold",
    isBestseller: true,
    href: "/product/radiant-solitaire-ring",
  },
  {
    id: 2,
    name: "Celestial Necklace",
    price: 3299,
    image: "/luxury-gold-necklace-on-neutral-background.jpg",
    category: "Necklaces",
    material: "18k Gold",
    isNew: true,
    href: "/product/celestial-necklace",
  },
  {
    id: 3,
    name: "Pearl Drop Earrings",
    price: 1899,
    image: "/luxury-pearl-earrings-on-neutral-background.jpg",
    category: "Earrings",
    material: "White Gold",
    href: "/product/pearl-drop-earrings",
  },
  {
    id: 4,
    name: "Infinity Bracelet",
    price: 2199,
    image: "/luxury-jewelry-bracelet-wrist.jpg",
    category: "Bracelets",
    material: "Rose Gold",
    isBestseller: true,
    href: "/product/infinity-bracelet",
  },
  {
    id: 5,
    name: "Eternal Band",
    price: 2499,
    image: "/luxury-diamond-ring-on-neutral-background.jpg",
    category: "Rings",
    material: "Platinum",
    href: "/product/eternal-band",
  },
  {
    id: 6,
    name: "Sapphire Pendant",
    price: 2899,
    image: "/luxury-gold-necklace-on-neutral-background.jpg",
    category: "Necklaces",
    material: "18k Gold",
    isNew: true,
    href: "/product/sapphire-pendant",
  },
  {
    id: 7,
    name: "Diamond Studs",
    price: 3499,
    image: "/luxury-pearl-earrings-on-neutral-background.jpg",
    category: "Earrings",
    material: "White Gold",
    isBestseller: true,
    href: "/product/diamond-studs",
  },
  {
    id: 8,
    name: "Tennis Bracelet",
    price: 4599,
    image: "/luxury-jewelry-bracelet-wrist.jpg",
    category: "Bracelets",
    material: "Platinum",
    href: "/product/tennis-bracelet",
  },
]

interface ProductGridProps {
  filteredProducts?: Product[]
}

export function ProductGrid({ filteredProducts = products }: ProductGridProps) {
  const [sortBy, setSortBy] = useState("featured")
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "name":
        return a.name.localeCompare(b.name)
      default:
        return 0
    }
  })

  return (
    <>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <p className="text-muted-foreground">
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}
        </p>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name">Name: A to Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
          {sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your search criteria.</p>
        </div>
      )}

      {/* Quick View Modal */}
      <Dialog open={!!quickViewProduct} onOpenChange={() => setQuickViewProduct(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-light">{quickViewProduct?.name}</DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="aspect-square">
              <ProductViewer3D productType="ring" />
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-3xl font-light">${quickViewProduct?.price.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground mt-2">{quickViewProduct?.material}</p>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" size="lg">
                View Full Details
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
