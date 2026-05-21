'use client'

import { motion } from 'framer-motion'
import { products } from '@/data/products'
import { useWishlistStore } from '@/hooks/useWishlistStore'
import { ProductCard } from '@/components/product/product-card'
import { Button } from '@/components/ui/button'
import { Heart, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function WishlistPage() {
  const { items } = useWishlistStore()
  const wishlistProducts = products.filter((p) => items.includes(p.id))

  if (wishlistProducts.length === 0) {
    return (
      <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 rounded-full bg-cream-100 dark:bg-luxury-dark flex items-center justify-center mx-auto mb-6">
              <Heart size={40} className="text-luxury-gray" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-4">Your Wishlist is Empty</h1>
            <p className="text-luxury-gray mb-8">Save your favorite products to purchase them later.</p>
            <Link href="/shop">
              <Button size="lg">
                Explore Products
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl font-bold text-luxury-black dark:text-white mb-2">
            My Wishlist
          </h1>
          <p className="text-luxury-gray">
            {wishlistProducts.length} saved items
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlistProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
