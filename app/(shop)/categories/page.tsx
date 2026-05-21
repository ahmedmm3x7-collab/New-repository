'use client'

import { motion } from 'framer-motion'
import { categories } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function CategoriesPage() {
  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mb-4">
            Shop by Category
          </h1>
          <p className="text-luxury-gray dark:text-white/60 max-w-2xl mx-auto">
            Explore our curated collections of premium beauty products across skincare, haircare, and body care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/shop?category=${category.slug}`}>
                <div className="group relative rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <h3 className="font-serif text-2xl font-bold text-white mb-2">
                      {category.name}
                    </h3>
                    <p className="text-white/70 text-sm mb-4">{category.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-white/60 text-sm">{category.productCount} products</span>
                      <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white group-hover:text-luxury-black transition-all">
                        <ArrowRight size={18} className="text-white group-hover:text-luxury-black" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Subcategories */}
              {category.subcategories.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {category.subcategories.map((sub) => (
                    <Link
                      key={sub}
                      href={`/shop?category=${category.slug}&subcategory=${sub.toLowerCase()}`}
                      className="px-3 py-1.5 rounded-full bg-white dark:bg-luxury-dark text-sm text-luxury-gray hover:bg-rose-100 dark:hover:bg-rose-900/30 hover:text-rose-600 transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
