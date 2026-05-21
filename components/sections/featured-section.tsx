'use client'

import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const tabs = [
  { id: 'bestsellers', label: 'Best Sellers' },
  { id: 'trending', label: 'Trending' },
  { id: 'new', label: 'New Arrivals' },
]

export function FeaturedSection() {
  const [activeTab, setActiveTab] = useState('bestsellers')

  const filteredProducts = products.filter((p) => {
    if (activeTab === 'bestsellers') return p.isBestseller
    if (activeTab === 'trending') return p.isTrending
    if (activeTab === 'new') return p.isNew
    return true
  })

  return (
    <section className="py-24 bg-cream-50 dark:bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Curated For You</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mt-2">
            Featured Products
          </h2>
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-6 py-3 rounded-full text-sm font-medium transition-all duration-300',
                activeTab === tab.id
                  ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black'
                  : 'bg-white text-luxury-gray hover:bg-luxury-black hover:text-white dark:bg-luxury-black dark:text-white/60 dark:hover:bg-white dark:hover:text-luxury-black'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/shop">
            <Button variant="outline" size="lg" className="group">
              View All Products
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
