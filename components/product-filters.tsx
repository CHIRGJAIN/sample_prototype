"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { SlidersHorizontal, X } from "lucide-react"

interface FilterOptions {
  categories: string[]
  materials: string[]
  priceRange: [number, number]
  gemstones: string[]
}

interface ProductFiltersProps {
  filters: FilterOptions
  onFilterChange: (filters: FilterOptions) => void
}

const categories = ["Rings", "Necklaces", "Earrings", "Bracelets", "Pendants"]
const materials = ["18k Gold", "White Gold", "Rose Gold", "Platinum", "Silver"]
const gemstones = ["Diamond", "Sapphire", "Ruby", "Emerald", "Pearl"]

export function ProductFilters({ filters, onFilterChange }: ProductFiltersProps) {
  const [localFilters, setLocalFilters] = useState(filters)

  const handleCategoryToggle = (category: string) => {
    const newCategories = localFilters.categories.includes(category)
      ? localFilters.categories.filter((c) => c !== category)
      : [...localFilters.categories, category]

    const newFilters = { ...localFilters, categories: newCategories }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleMaterialToggle = (material: string) => {
    const newMaterials = localFilters.materials.includes(material)
      ? localFilters.materials.filter((m) => m !== material)
      : [...localFilters.materials, material]

    const newFilters = { ...localFilters, materials: newMaterials }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleGemstoneToggle = (gemstone: string) => {
    const newGemstones = localFilters.gemstones.includes(gemstone)
      ? localFilters.gemstones.filter((g) => g !== gemstone)
      : [...localFilters.gemstones, gemstone]

    const newFilters = { ...localFilters, gemstones: newGemstones }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handlePriceChange = (value: number[]) => {
    const newFilters = { ...localFilters, priceRange: [value[0], value[1]] as [number, number] }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const resetFilters = {
      categories: [],
      materials: [],
      priceRange: [0, 10000] as [number, number],
      gemstones: [],
    }
    setLocalFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium uppercase tracking-wider text-sm">Category</h3>
        </div>
        <div className="space-y-3">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox
                id={`category-${category}`}
                checked={localFilters.categories.includes(category)}
                onCheckedChange={() => handleCategoryToggle(category)}
              />
              <Label htmlFor={`category-${category}`} className="text-sm cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-4">
        <h3 className="font-medium uppercase tracking-wider text-sm">Price Range</h3>
        <div className="space-y-4">
          <Slider
            min={0}
            max={10000}
            step={100}
            value={[localFilters.priceRange[0], localFilters.priceRange[1]]}
            onValueChange={handlePriceChange}
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${localFilters.priceRange[0].toLocaleString()}</span>
            <span>${localFilters.priceRange[1].toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Materials */}
      <div className="space-y-4">
        <h3 className="font-medium uppercase tracking-wider text-sm">Material</h3>
        <div className="space-y-3">
          {materials.map((material) => (
            <div key={material} className="flex items-center space-x-2">
              <Checkbox
                id={`material-${material}`}
                checked={localFilters.materials.includes(material)}
                onCheckedChange={() => handleMaterialToggle(material)}
              />
              <Label htmlFor={`material-${material}`} className="text-sm cursor-pointer">
                {material}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Gemstones */}
      <div className="space-y-4">
        <h3 className="font-medium uppercase tracking-wider text-sm">Gemstone</h3>
        <div className="space-y-3">
          {gemstones.map((gemstone) => (
            <div key={gemstone} className="flex items-center space-x-2">
              <Checkbox
                id={`gemstone-${gemstone}`}
                checked={localFilters.gemstones.includes(gemstone)}
                onCheckedChange={() => handleGemstoneToggle(gemstone)}
              />
              <Label htmlFor={`gemstone-${gemstone}`} className="text-sm cursor-pointer">
                {gemstone}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Clear Filters */}
      <Button variant="outline" className="w-full bg-transparent" onClick={clearFilters}>
        <X className="mr-2 h-4 w-4" />
        Clear All Filters
      </Button>
    </div>
  )

  return (
    <>
      {/* Desktop Filters */}
      <div className="hidden lg:block">
        <FilterContent />
      </div>

      {/* Mobile Filters */}
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="lg:hidden w-full bg-transparent">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full sm:max-w-md overflow-y-auto">
          <SheetHeader>
            <SheetTitle className="font-serif text-2xl font-light">Filters</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FilterContent />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
