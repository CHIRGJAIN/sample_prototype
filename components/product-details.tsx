"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingBag, Heart, Share2, Truck, Shield, RotateCcw, Sparkles } from "lucide-react"

interface ProductDetailsProps {
  product: {
    name: string
    price: number
    description: string
    material: string
    gemstone?: string
    size?: string
    inStock: boolean
  }
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-4">
          <h1 className="font-serif text-3xl lg:text-4xl font-light text-balance">{product.name}</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsFavorite(!isFavorite)}
            className={isFavorite ? "text-red-500" : ""}
          >
            <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <p className="text-3xl font-light">${product.price.toLocaleString()}</p>
          {product.inStock ? (
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              In Stock
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-red-100 text-red-800">
              Out of Stock
            </Badge>
          )}
        </div>
      </div>

      <Separator />

      {/* Description */}
      <div className="space-y-3">
        <h3 className="font-medium uppercase tracking-wider text-sm">Description</h3>
        <p className="text-muted-foreground leading-relaxed">{product.description}</p>
      </div>

      {/* Specifications */}
      <div className="space-y-3">
        <h3 className="font-medium uppercase tracking-wider text-sm">Specifications</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground">Material</p>
            <p className="font-medium">{product.material}</p>
          </div>
          {product.gemstone && (
            <div>
              <p className="text-muted-foreground">Gemstone</p>
              <p className="font-medium">{product.gemstone}</p>
            </div>
          )}
          {product.size && (
            <div>
              <p className="text-muted-foreground">Size</p>
              <p className="font-medium">{product.size}</p>
            </div>
          )}
        </div>
      </div>

      <Separator />

      {/* Quantity & Add to Cart */}
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center border border-border rounded-md">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              disabled={!product.inStock}
            >
              -
            </Button>
            <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
            <Button variant="ghost" size="sm" onClick={() => setQuantity(quantity + 1)} disabled={!product.inStock}>
              +
            </Button>
          </div>

          <Button
            className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
            size="lg"
            disabled={!product.inStock}
          >
            <ShoppingBag className="mr-2 h-5 w-5" />
            Add to Cart
          </Button>
        </div>

        <Button variant="outline" size="lg" className="w-full bg-transparent">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>

      <Separator />

      {/* Features */}
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Truck className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-sm">Free Shipping</p>
            <p className="text-xs text-muted-foreground">Complimentary shipping on all orders</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Shield className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-sm">Lifetime Warranty</p>
            <p className="text-xs text-muted-foreground">Covered against manufacturing defects</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <RotateCcw className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-sm">30-Day Returns</p>
            <p className="text-xs text-muted-foreground">Easy returns within 30 days of purchase</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Sparkles className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-sm">Complimentary Cleaning</p>
            <p className="text-xs text-muted-foreground">Free professional cleaning service</p>
          </div>
        </div>
      </div>
    </div>
  )
}
