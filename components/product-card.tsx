"use client"

import { useState } from "react"
import Link from "next/link"
import { Heart, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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

interface ProductCardProps {
  product: Product
  onQuickView?: (product: Product) => void
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="group relative" onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}>
      {/* Image Container */}
      <Link href={product.href} className="block relative aspect-square overflow-hidden rounded-lg bg-secondary">
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge className="bg-accent text-accent-foreground">New</Badge>}
          {product.isBestseller && <Badge className="bg-primary text-primary-foreground">Bestseller</Badge>}
        </div>

        {/* Quick Actions */}
        <div
          className={`absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300 ${
            isHovered ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"
          }`}
        >
          <Button
            size="icon"
            variant="secondary"
            className="bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={(e) => {
              e.preventDefault()
              setIsFavorite(!isFavorite)
            }}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-current text-red-500" : ""}`} />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={(e) => {
              e.preventDefault()
              onQuickView?.(product)
            }}
          >
            <Eye className="h-4 w-4" />
          </Button>
        </div>

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      </Link>

      {/* Product Info */}
      <div className="mt-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <Link href={product.href} className="flex-1">
            <h3 className="font-medium group-hover:text-accent transition-colors line-clamp-1">{product.name}</h3>
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <p className="font-medium">${product.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  )
}
