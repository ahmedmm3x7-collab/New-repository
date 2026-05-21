'use client'

import { Product } from '@/types'
import { Heart, ShoppingBag, Eye } from 'lucide-react'
import { Button } from './button'
import { StarRating } from './star-rating'
import { Badge } from './badge'
import { useCartStore } from '@/hooks/useCartStore'
import { useWishlistStore } from '@/hooks/useWishlistStore'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn, formatPrice } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'horizontal'
  className?: string
}

export function ProductCard({ product, variant = 'default', className }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [currentImage, setCurrentImage] = useState(0)
  const addItem = useCartStore((state) => state.addItem)
  const { isInWishlist, toggleItem } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price

  if (variant === 'horizontal') {
    return (
      <motion.div
        className={cn('flex gap-4 bg-white dark:bg-luxury-dark rounded-2xl p-4 shadow-sm hover:shadow-lg transition-shadow', className)}
        whileHover={{ y: -2 }}
      >
        <div className="relative w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden bg-cream-50">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
          {product.discount > 0 && (
            <Badge variant="danger" className="absolute top-2 left-2">
              -{product.discount}%
            </Badge>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs text-luxury-gray uppercase tracking-wider">{product.brand}</p>
            <Link href={`/product/${product.id}`}>
              <h3 className="font-serif text-lg font-medium text-luxury-black dark:text-white mt-1 hover:text-rose-400 transition-colors">
                {product.name}
              </h3>
            </Link>
            <StarRating rating={product.rating} reviewCount={product.reviewCount} size={14} />
          </div>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-semibold">{formatPrice(discountedPrice)}</span>
              {product.originalPrice && (
                <span className="text-sm text-luxury-gray line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => toggleItem(product.id)}
                className={cn(
                  'p-2 rounded-full transition-colors',
                  inWishlist ? 'bg-rose-100 text-rose-500' : 'bg-cream-100 text-luxury-gray hover:bg-rose-100 hover:text-rose-500'
                )}
              >
                <Heart size={18} className={cn(inWishlist && 'fill-rose-500')} />
              </button>
              <Button size="sm" onClick={() => addItem(product)}>
                <ShoppingBag size={16} className="mr-1" />
                Add
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      className={cn('group relative bg-white dark:bg-luxury-dark rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500', className)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setCurrentImage(0) }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-cream-50 dark:bg-luxury-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image
              src={product.images[currentImage]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && <Badge variant="info">New</Badge>}
          {product.discount > 0 && (
            <Badge variant="danger">-{product.discount}%</Badge>
          )}
          {product.isBestseller && <Badge variant="warning">Best Seller</Badge>}
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={(e) => { e.preventDefault(); toggleItem(product.id) }}
            className={cn(
              'p-2.5 rounded-full backdrop-blur-md transition-all duration-300',
              inWishlist
                ? 'bg-rose-500 text-white'
                : 'bg-white/80 text-luxury-black hover:bg-rose-500 hover:text-white'
            )}
          >
            <Heart size={18} className={cn(inWishlist && 'fill-white')} />
          </button>
          <Link
            href={`/product/${product.id}`}
            className="p-2.5 rounded-full bg-white/80 text-luxury-black hover:bg-luxury-black hover:text-white backdrop-blur-md transition-all duration-300"
          >
            <Eye size={18} />
          </Link>
        </div>

        {/* Add to Cart Button */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          transition={{ duration: 0.3 }}
        >
          <Button
            fullWidth
            onClick={() => addItem(product)}
            className="backdrop-blur-md bg-white/90 text-luxury-black hover:bg-luxury-black hover:text-white"
          >
            <ShoppingBag size={18} className="mr-2" />
            Add to Cart
          </Button>
        </motion.div>

        {/* Image Dots */}
        {product.images.length > 1 && isHovered && (
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-1.5">
            {product.images.map((_, i) => (
              <button
                key={i}
                onMouseEnter={() => setCurrentImage(i)}
                className={cn(
                  'w-2 h-2 rounded-full transition-all duration-300',
                  currentImage === i ? 'bg-white w-4' : 'bg-white/50'
                )}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-luxury-gray uppercase tracking-wider">{product.brand}</p>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-base font-medium text-luxury-black dark:text-white mt-1 line-clamp-1 hover:text-rose-400 transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="mt-2">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size={14} />
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-serif text-lg font-semibold text-luxury-black dark:text-white">
            {formatPrice(discountedPrice)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-luxury-gray line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
