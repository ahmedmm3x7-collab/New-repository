'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { products } from '@/data/products'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
  Grid3X3,
  LayoutList,
} from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { Product } from '@/types'

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'bestselling', label: 'Best Selling' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
]

const filters = {
  category: ['skincare', 'haircare', 'bodycare'],
  skinType: ['dry', 'oily', 'combination', 'sensitive', 'normal'],
  hairType: ['straight', 'wavy', 'curly', 'coily', 'fine'],
  concerns: ['acne', 'aging', 'dark-spots', 'dryness', 'dullness', 'damage', 'frizz'],
  priceRange: [
    { min: 0, max: 30, label: 'Under $30' },
    { min: 30, max: 60, label: '$30 - $60' },
    { min: 60, max: 100, label: '$60 - $100' },
    { min: 100, max: Infinity, label: '$100+' },
  ],
  brand: ['Lumière', 'Névé', 'Velvet'],
  rating: [4, 4.5, 4.8],
}

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({})
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200])

  const toggleFilter = (category: string, value: string) => {
    setSelectedFilters((prev) => {
      const current = prev[category] || []
      if (current.includes(value)) {
        return { ...prev, [category]: current.filter((v) => v !== value) }
      }
      return { ...prev, [category]: [...current, value] }
    })
  }

  const clearFilters = () => {
    setSelectedFilters({})
    setPriceRange([0, 200])
    setSearchQuery('')
  }

  const activeFilterCount = Object.values(selectedFilters).reduce(
    (sum, arr) => sum + arr.length,
    0
  )

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query))
      )
    }

    // Category
    if (selectedFilters.category?.length) {
      result = result.filter((p) => selectedFilters.category.includes(p.category))
    }

    // Skin Type
    if (selectedFilters.skinType?.length) {
      result = result.filter((p) =>
        p.skinType?.some((st) => selectedFilters.skinType.includes(st))
      )
    }

    // Hair Type
    if (selectedFilters.hairType?.length) {
      result = result.filter((p) =>
        p.hairType?.some((ht) => selectedFilters.hairType.includes(ht))
      )
    }

    // Concerns
    if (selectedFilters.concerns?.length) {
      result = result.filter((p) =>
        p.concerns?.some((c) => selectedFilters.concerns.includes(c))
      )
    }

    // Brand
    if (selectedFilters.brand?.length) {
      result = result.filter((p) => selectedFilters.brand.includes(p.brand))
    }

    // Price Range
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    )

    // Rating
    if (selectedFilters.rating?.length) {
      const minRating = Math.min(...selectedFilters.rating.map(Number))
      result = result.filter((p) => p.rating >= minRating)
    }

    // Sort
    switch (sortBy) {
      case 'bestselling':
        result.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
    }

    return result
  }, [searchQuery, selectedFilters, sortBy, priceRange])

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white">
            Shop All Products
          </h1>
          <p className="text-luxury-gray dark:text-white/60 mt-2">
            {filteredProducts.length} products found
          </p>
        </motion.div>

        {/* Search & Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-luxury-dark border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2"
              >
                <X size={18} className="text-luxury-gray" />
              </button>
            )}
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={cn(
                'flex items-center gap-2 px-6 py-3 rounded-full border transition-colors',
                isFilterOpen || activeFilterCount > 0
                  ? 'bg-luxury-black text-white border-luxury-black dark:bg-white dark:text-luxury-black dark:border-white'
                  : 'bg-white dark:bg-luxury-dark border-luxury-black/10 dark:border-white/10 hover:border-luxury-black'
              )}
            >
              <SlidersHorizontal size={18} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none px-6 py-3 pr-10 rounded-full bg-white dark:bg-luxury-dark border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 cursor-pointer"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={18} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="hidden sm:flex bg-white dark:bg-luxury-dark rounded-full border border-luxury-black/10 dark:border-white/10 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 rounded-full transition-colors',
                  viewMode === 'grid' ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black' : 'text-luxury-gray'
                )}
              >
                <Grid3X3 size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 rounded-full transition-colors',
                  viewMode === 'list' ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black' : 'text-luxury-gray'
                )}
              >
                <LayoutList size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters */}
        {activeFilterCount > 0 && (
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {Object.entries(selectedFilters).map(([category, values]) =>
              values.map((value) => (
                <button
                  key={`${category}-${value}`}
                  onClick={() => toggleFilter(category, value)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 text-sm"
                >
                  {value}
                  <X size={14} />
                </button>
              ))
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-luxury-gray hover:text-rose-500 transition-colors underline"
            >
              Clear all
            </button>
          </motion.div>
        )}

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <AnimatePresence>
            {isFilterOpen && (
              <motion.aside
                className="w-64 flex-shrink-0 hidden lg:block"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6 sticky top-32">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-medium">Filters</h3>
                    <button onClick={() => setIsFilterOpen(false)}>
                      <X size={18} className="text-luxury-gray" />
                    </button>
                  </div>

                  {/* Category */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Category</h4>
                    <div className="space-y-2">
                      {filters.category.map((cat) => (
                        <label key={cat} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.category?.includes(cat)}
                            onChange={() => toggleFilter('category', cat)}
                            className="w-4 h-4 rounded border-luxury-black/20 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm capitalize">{cat}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Brand */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Brand</h4>
                    <div className="space-y-2">
                      {filters.brand.map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.brand?.includes(brand)}
                            onChange={() => toggleFilter('brand', brand)}
                            className="w-4 h-4 rounded border-luxury-black/20 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm">{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Skin Type */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Skin Type</h4>
                    <div className="space-y-2">
                      {filters.skinType.map((type) => (
                        <label key={type} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.skinType?.includes(type)}
                            onChange={() => toggleFilter('skinType', type)}
                            className="w-4 h-4 rounded border-luxury-black/20 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm capitalize">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Price Range</h4>
                    <div className="space-y-2">
                      {filters.priceRange.map((range) => (
                        <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={
                              priceRange[0] === range.min &&
                              (range.max === Infinity ? priceRange[1] >= 100 : priceRange[1] === range.max)
                            }
                            onChange={() => setPriceRange([range.min, range.max === Infinity ? 200 : range.max])}
                            className="w-4 h-4 rounded border-luxury-black/20 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <h4 className="text-sm font-medium mb-3">Minimum Rating</h4>
                    <div className="space-y-2">
                      {filters.rating.map((rating) => (
                        <label key={rating} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={selectedFilters.rating?.includes(String(rating))}
                            onChange={() => toggleFilter('rating', String(rating))}
                            className="w-4 h-4 rounded border-luxury-black/20 text-rose-500 focus:ring-rose-500"
                          />
                          <span className="text-sm">{rating}+ Stars</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <Search size={48} className="mx-auto text-luxury-gray mb-4" />
                <h3 className="font-serif text-xl font-medium mb-2">No products found</h3>
                <p className="text-luxury-gray mb-4">Try adjusting your filters or search query</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            ) : (
              <div className={cn(
                'grid gap-6',
                viewMode === 'grid'
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              )}>
                <AnimatePresence mode="popLayout">
                  {filteredProducts.map((product, i) => (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                    >
                      <ProductCard
                        product={product}
                        variant={viewMode === 'list' ? 'horizontal' : 'default'}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
