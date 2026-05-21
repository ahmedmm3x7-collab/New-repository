'use client'

import { motion } from 'framer-motion'
import { useCartStore } from '@/hooks/useCartStore'
import { Button } from '@/components/ui/button'
import { CreditCard, Truck, Shield, Check } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CheckoutPage() {
  const router = useRouter()
  const { items, getTotalPrice, clearCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  const [isComplete, setIsComplete] = useState(false)

  const subtotal = getTotalPrice()
  const shipping = subtotal > 50 ? 0 : 5.99
  const total = subtotal + shipping

  const handlePlaceOrder = async () => {
    setIsProcessing(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsProcessing(false)
    setIsComplete(true)
    clearCart()
  }

  if (items.length === 0 && !isComplete) {
    router.push('/cart')
    return null
  }

  if (isComplete) {
    return (
      <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
        <div className="max-w-lg mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-green-600" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-4">Order Confirmed!</h1>
            <p className="text-luxury-gray mb-8">
              Thank you for your purchase. You will receive a confirmation email shortly.
            </p>
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6 mb-8">
              <p className="text-sm text-luxury-gray">Order Number</p>
              <p className="font-serif text-xl font-bold">#ORD-{Math.random().toString(36).substr(2, 6).toUpperCase()}</p>
            </div>
            <Button onClick={() => router.push('/shop')}>
              Continue Shopping
            </Button>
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
            Checkout
          </h1>
          <p className="text-luxury-gray">Complete your purchase</p>
        </motion.div>

        {/* Steps */}
        <div className="flex items-center gap-4 mb-12">
          {['Shipping', 'Payment', 'Review'].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-colors',
                  step > i + 1
                    ? 'bg-green-500 text-white'
                    : step === i + 1
                    ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black'
                    : 'bg-cream-100 dark:bg-luxury-dark text-luxury-gray'
                )}
              >
                {step > i + 1 ? <Check size={18} /> : i + 1}
              </div>
              <span
                className={cn(
                  'text-sm font-medium hidden sm:block',
                  step >= i + 1 ? 'text-luxury-black dark:text-white' : 'text-luxury-gray'
                )}
              >
                {s}
              </span>
              {i < 2 && <div className="w-8 h-0.5 bg-luxury-black/10 dark:bg-white/10" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.div
                className="bg-white dark:bg-luxury-dark rounded-2xl p-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <Truck size={20} />
                  Shipping Information
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">First Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Last Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">City</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">ZIP Code</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Country</label>
                    <input type="text" defaultValue="United States" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                </div>
                <div className="mt-8">
                  <Button onClick={() => setStep(2)}>Continue to Payment</Button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                className="bg-white dark:bg-luxury-dark rounded-2xl p-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="font-serif text-xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard size={20} />
                  Payment Method
                </h2>
                <div className="space-y-4 mb-8">
                  {['Credit Card', 'PayPal', 'Apple Pay'].map((method) => (
                    <label
                      key={method}
                      className="flex items-center gap-4 p-4 rounded-xl border border-luxury-black/10 dark:border-white/10 cursor-pointer hover:border-rose-400 transition-colors"
                    >
                      <input type="radio" name="payment" className="w-4 h-4 text-rose-500" defaultChecked={method === 'Credit Card'} />
                      <span className="font-medium">{method}</span>
                    </label>
                  ))}
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Expiry Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">CVV</label>
                      <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent" />
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 mt-8">
                  <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                  <Button onClick={() => setStep(3)}>Review Order</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                className="bg-white dark:bg-luxury-dark rounded-2xl p-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2 className="font-serif text-xl font-bold mb-6">Review Your Order</h2>
                <div className="space-y-4 mb-8">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.product.name}</h4>
                        <p className="text-sm text-luxury-gray">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
                  <Button onClick={handlePlaceOrder} isLoading={isProcessing}>
                    Place Order
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6 sticky top-32">
              <h2 className="font-serif text-xl font-bold mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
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
              <div className="flex items-center gap-2 text-sm text-luxury-gray">
                <Shield size={16} />
                <span>Secure checkout</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
