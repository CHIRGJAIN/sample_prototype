"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ProductViewer3D } from "@/components/product-viewer-3d"
import { ProductDetails } from "@/components/product-details"
import { ARViewerModal } from "@/components/ar-viewer-modal"
import { RelatedProducts } from "@/components/related-products"
import { Footer } from "@/components/footer"

// Mock product data
const product = {
  name: "Radiant Solitaire Ring",
  price: 4299,
  description:
    "A timeless masterpiece featuring a brilliant-cut diamond set in 18k white gold. This exquisite ring showcases exceptional craftsmanship with a classic six-prong setting that maximizes light reflection, creating unparalleled brilliance and fire.",
  material: "18k White Gold",
  gemstone: "1.5ct Diamond (VS1, F)",
  size: "Size 6 (Resizable)",
  inStock: true,
}

export default function ProductPage() {
  const [isARModalOpen, setIsARModalOpen] = useState(false)

  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Product Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* 3D Viewer */}
            <div className="order-2 lg:order-1">
              <ProductViewer3D productType="ring" onARClick={() => setIsARModalOpen(true)} />
            </div>

            {/* Product Details */}
            <div className="order-1 lg:order-2">
              <ProductDetails product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <RelatedProducts />

      {/* AR Modal */}
      <ARViewerModal isOpen={isARModalOpen} onClose={() => setIsARModalOpen(false)} productName={product.name} />

      <Footer />
    </main>
  )
}
