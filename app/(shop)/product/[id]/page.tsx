'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { products, reviews } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { StarRating } from '@/components/ui/star-rating'
import { ProductCard } from '@/components/product/product-card'
import { useCartStore } from '@/hooks/useCartStore'
import { useWishlistStore } from '@/hooks/useWishlistStore'
import {
  Heart,
  ShoppingBag,
  Share2,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
  ChevronDown,
  Check,
  Star,
  ThumbsUp,
} from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const product = products.find((p) => p.id === params.id)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [isZoomed, setIsZoomed] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const addItem = useCartStore((state) => state.addItem)
  const { isInWishlist, toggleItem } = useWishlistStore()

  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-3xl font-bold">Product not found</h1>
      </div>
    )
  }

  const productReviews = reviews.filter((r) => r.productId === product.id)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : product.price

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'ingredients', label: 'Ingredients' },
    { id: 'how-to-use', label: 'How to Use' },
    { id: 'reviews', label: `Reviews (${product.reviewCount})` },
  ]

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-luxury-gray mb-8">
          <Link href="/" className="hover:text-rose-500 transition-colors">Home</Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-rose-500 transition-colors capitalize">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-luxury-black dark:text-white">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="sticky top-32">
              {/* Main Image */}
              <div
                className="relative aspect-square rounded-2xl overflow-hidden bg-white dark:bg-luxury-dark cursor-zoom-in"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className={cn(
                    'object-cover transition-transform duration-300',
                    isZoomed && 'scale-150'
                  )}
                  style={
                    isZoomed
                      ? {
                          transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                        }
                      : undefined
                  }
                />
                {product.discount > 0 && (
                  <Badge variant="danger" className="absolute top-4 left-4 text-sm px-3 py-1">
                    -{product.discount}% OFF
                  </Badge>
                )}
                {product.isNew && (
                  <Badge variant="info" className="absolute top-4 left-4 mt-10 text-sm px-3 py-1">
                    New
                  </Badge>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 mt-4">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={cn(
                      'relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors',
                      selectedImage === i
                        ? 'border-rose-500'
                        : 'border-transparent hover:border-luxury-black/20'
                    )}
                  >
                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-2">
              <span className="text-sm text-luxury-gray uppercase tracking-wider">{product.brand}</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black dark:text-white mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-6">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size={20} />
              <span className="text-sm text-luxury-gray">|</span>
              <span className="text-sm text-green-600 flex items-center gap-1">
                <Check size={14} />
                In Stock ({product.stock} left)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-8">
              <span className="font-serif text-3xl font-bold text-luxury-black dark:text-white">
                {formatPrice(discountedPrice)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-luxury-gray line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {product.discount > 0 && (
                <Badge variant="success">Save {formatPrice(product.originalPrice! - discountedPrice)}</Badge>
              )}
            </div>

            {/* Short Description */}
            <p className="text-luxury-gray dark:text-white/70 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-cream-100 dark:bg-luxury-dark text-sm text-luxury-gray capitalize"
                >
                  {tag.replace('-', ' ')}
                </span>
              ))}
            </div>

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex items-center border border-luxury-black/10 dark:border-white/10 rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-l-full transition-colors"
                >
                  <Minus size={18} />
                </button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-4 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-r-full transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>

              <Button
                size="lg"
                fullWidth
                onClick={() => addItem(product, quantity)}
                className="flex-1"
              >
                <ShoppingBag size={20} className="mr-2" />
                Add to Cart
              </Button>

              <button
                onClick={() => toggleItem(product.id)}
                className={cn(
                  'p-4 rounded-full border-2 transition-all',
                  isInWishlist(product.id)
                    ? 'border-rose-500 bg-rose-50 text-rose-500'
                    : 'border-luxury-black/10 dark:border-white/10 hover:border-rose-500 hover:text-rose-500'
                )}
              >
                <Heart size={22} className={cn(isInWishlist(product.id) && 'fill-rose-500')} />
              </button>

              <button className="p-4 rounded-full border-2 border-luxury-black/10 dark:border-white/10 hover:border-luxury-black transition-colors">
                <Share2 size={22} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-white dark:bg-luxury-dark rounded-2xl mb-8">
              {[
                { icon: Truck, label: 'Free Shipping', desc: 'Orders over $50' },
                { icon: Shield, label: 'Secure Payment', desc: '100% protected' },
                { icon: RotateCcw, label: 'Easy Returns', desc: '30-day policy' },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <item.icon size={24} className="mx-auto text-rose-500 mb-2" />
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-luxury-gray">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div className="border-b border-luxury-black/10 dark:border-white/10 mb-6">
              <div className="flex gap-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'pb-4 text-sm font-medium transition-colors relative',
                      activeTab === tab.id
                        ? 'text-rose-500'
                        : 'text-luxury-gray hover:text-luxury-black dark:hover:text-white'
                    )}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-500"
                        layoutId="product-tab"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeTab === 'description' && (
                  <div className="space-y-6">
                    <p className="text-luxury-gray dark:text-white/70 leading-relaxed">
                      {product.description}
                    </p>
                    <div>
                      <h4 className="font-medium mb-3">Key Benefits</h4>
                      <ul className="space-y-2">
                        {product.benefits.map((benefit, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-luxury-gray dark:text-white/70">
                            <Check size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {product.skinType && (
                      <div>
                        <h4 className="font-medium mb-3">Suitable For</h4>
                        <div className="flex flex-wrap gap-2">
                          {product.skinType.map((type) => (
                            <span
                              key={type}
                              className="px-3 py-1 rounded-full bg-cream-100 dark:bg-luxury-dark text-sm capitalize"
                            >
                              {type} Skin
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'ingredients' && (
                  <div>
                    <h4 className="font-medium mb-4">Key Ingredients</h4>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {product.ingredients.map((ingredient, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-3 bg-white dark:bg-luxury-dark rounded-xl"
                        >
                          <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0">
                            <span className="text-xs font-bold text-rose-600">{i + 1}</span>
                          </div>
                          <span className="text-sm">{ingredient}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'how-to-use' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium mb-3">Directions</h4>
                      <p className="text-luxury-gray dark:text-white/70 leading-relaxed">
                        {product.usage}
                      </p>
                    </div>
                    <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
                      <h4 className="font-medium text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-2">
                        <Shield size={18} />
                        Warnings & Precautions
                      </h4>
                      <p className="text-sm text-amber-700 dark:text-amber-300">
                        {product.warnings}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Rating Summary */}
                    <div className="flex items-center gap-8 p-6 bg-white dark:bg-luxury-dark rounded-2xl">
                      <div className="text-center">
                        <p className="font-serif text-5xl font-bold">{product.rating}</p>
                        <StarRating rating={product.rating} showValue={false} />
                        <p className="text-sm text-luxury-gray mt-1">{product.reviewCount} reviews</p>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map((star) => {
                          const count = productReviews.filter((r) => Math.floor(r.rating) === star).length
                          const percentage = productReviews.length > 0 ? (count / productReviews.length) * 100 : 0
                          return (
                            <div key={star} className="flex items-center gap-3">
                              <span className="text-sm w-3">{star}</span>
                              <Star size={14} className="text-amber-400 fill-amber-400" />
                              <div className="flex-1 h-2 bg-cream-100 dark:bg-luxury-dark rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-amber-400 rounded-full transition-all"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <span className="text-sm text-luxury-gray w-8">{count}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Reviews List */}
                    <div className="space-y-4">
                      {productReviews.map((review) => (
                        <div
                          key={review.id}
                          className="p-6 bg-white dark:bg-luxury-dark rounded-2xl"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex items-center gap-3">
                              <div className="relative w-10 h-10 rounded-full overflow-hidden">
                                <Image
                                  src={review.userAvatar || ''}
                                  alt={review.userName}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div>
                                <p className="font-medium text-sm">{review.userName}</p>
                                <p className="text-xs text-luxury-gray">Verified Buyer</p>
                              </div>
                            </div>
                            <span className="text-xs text-luxury-gray">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                          <StarRating rating={review.rating} size={14} showValue={false} />
                          <h4 className="font-medium mt-2">{review.title}</h4>
                          <p className="text-sm text-luxury-gray dark:text-white/60 mt-2">
                            {review.content}
                          </p>
                          <div className="flex items-center gap-4 mt-4 pt-4 border-t border-luxury-black/5">
                            <button className="flex items-center gap-1 text-sm text-luxury-gray hover:text-rose-500 transition-colors">
                              <ThumbsUp size={14} />
                              Helpful ({review.helpful})
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <h2 className="font-serif text-3xl font-bold text-luxury-black dark:text-white mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
