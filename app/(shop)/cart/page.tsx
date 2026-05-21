'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/hooks/useCartStore'
import { Button } from '@/components/ui/button'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { coupons } from '@/data/products'
import { useState } from 'react'

export default function CartPage() {
  const { items, removeItem, updateQuantity, getTotalPrice, getDiscountedPrice, clearCart } = useCartStore()
  const [couponCode, setCouponCode] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState<typeof coupons[0] | null>(null)
  const [couponError, setCouponError] = useState('')

  const subtotal = getTotalPrice()
  const discountedTotal = getDiscountedPrice()
  const itemDiscount = subtotal - discountedTotal

  const handleApplyCoupon = () => {
    const coupon = coupons.find((c) => c.code.toUpperCase() === couponCode.toUpperCase() && c.active)
    if (coupon) {
      if (coupon.minOrder && subtotal < coupon.minOrder) {
        setCouponError(`Minimum order of ${formatPrice(coupon.minOrder)} required`)
        return
      }
      setAppliedCoupon(coupon)
      setCouponError('')
    } else {
      setCouponError('Invalid coupon code')
    }
  }

  const couponDiscount = appliedCoupon
    ? appliedCoupon.type === 'percentage'
      ? Math.min(
          (discountedTotal * appliedCoupon.discount) / 100,
          appliedCoupon.maxDiscount || Infinity
        )
      : appliedCoupon.discount
    : 0

  const shipping = subtotal > 50 ? 0 : 5.99
  const total = discountedTotal - couponDiscount + shipping

  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-24 h-24 rounded-full bg-cream-100 dark:bg-luxury-dark flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={40} className="text-luxury-gray" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-4">Your Cart is Empty</h1>
            <p className="text-luxury-gray mb-8">Discover our products and add your favorites to the cart.</p>
            <Link href="/shop">
              <Button size="lg">
                Continue Shopping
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl font-bold text-luxury-black dark:text-white mb-2">
            Shopping Cart
          </h1>
          <p className="text-luxury-gray mb-8">
            {items.reduce((sum, item) => sum + item.quantity, 0)} items in your cart
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => {
              const product = item.product
              const itemPrice = product.discount
                ? product.price * (1 - product.discount / 100)
                : product.price

              return (
                <motion.div
                  key={product.id}
                  className="bg-white dark:bg-luxury-dark rounded-2xl p-4 sm:p-6 flex gap-4 sm:gap-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden flex-shrink-0 bg-cream-50">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs text-luxury-gray uppercase tracking-wider">{product.brand}</p>
                        <Link href={`/product/${product.id}`}>
                          <h3 className="font-serif text-lg font-medium hover:text-rose-500 transition-colors line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                      </div>
                      <button
                        onClick={() => removeItem(product.id)}
                        className="p-2 text-luxury-gray hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-luxury-black/10 dark:border-white/10 rounded-full">
                        <button
                          onClick={() => updateQuantity(product.id, item.quantity - 1)}
                          className="p-2 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-l-full transition-colors"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, item.quantity + 1)}
                          className="p-2 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-r-full transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-serif text-lg font-semibold">{formatPrice(itemPrice * item.quantity)}</p>
                        {product.discount > 0 && (
                          <p className="text-xs text-luxury-gray line-through">
                            {formatPrice(product.price * item.quantity)}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}

            <button
              onClick={clearCart}
              className="text-sm text-luxury-gray hover:text-red-500 transition-colors underline"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6 sticky top-32">
              <h2 className="font-serif text-xl font-bold mb-6">Order Summary</h2>

              {/* Coupon */}
              <div className="mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-gray" />
                    <input
                      type="text"
                      placeholder="Enter coupon code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-full border border-luxury-black/10 dark:border-white/10 text-sm focus:outline-none focus:border-rose-400 transition-colors bg-transparent"
                    />
                  </div>
                  <Button size="sm" onClick={handleApplyCoupon}>
                    Apply
                  </Button>
                </div>
                {couponError && (
                  <p className="text-xs text-red-500 mt-2">{couponError}</p>
                )}
                {appliedCoupon && (
                  <div className="flex items-center justify-between mt-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <span className="text-sm text-green-700 dark:text-green-400">
                      {appliedCoupon.code} applied
                    </span>
                    <button
                      onClick={() => { setAppliedCoupon(null); setCouponCode('') }}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {itemDiscount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Item Discounts</span>
                    <span>-{formatPrice(itemDiscount)}</span>
                  </div>
                )}
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Coupon ({appliedCoupon?.code})</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Shipping</span>
                  <span className={shipping === 0 ? 'text-green-600' : ''}>
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
                <div className="border-t border-luxury-black/10 dark:border-white/10 pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Total</span>
                    <span className="font-serif text-xl font-bold">{formatPrice(total)}</span>
                  </div>
                </div>
              </div>

              <Link href="/checkout">
                <Button fullWidth size="lg" className="mb-3">
                  Proceed to Checkout
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              </Link>

              <Link href="/shop">
                <Button variant="outline" fullWidth>
                  Continue Shopping
                </Button>
              </Link>

              {subtotal < 50 && (
                <p className="text-xs text-luxury-gray text-center mt-4">
                  Add {formatPrice(50 - subtotal)} more for free shipping!
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
