'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { orders } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  Truck,
  Package,
  CheckCircle,
  Clock,
  MapPin,
  CreditCard,
  Download,
  Printer,
} from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'

const statusSteps = [
  { status: 'pending', label: 'Order Placed', icon: Clock },
  { status: 'processing', label: 'Processing', icon: Package },
  { status: 'shipped', label: 'Shipped', icon: Truck },
  { status: 'delivered', label: 'Delivered', icon: CheckCircle },
]

const statusConfig = {
  pending: { color: 'text-amber-600', bg: 'bg-amber-100', label: 'Pending' },
  processing: { color: 'text-blue-600', bg: 'bg-blue-100', label: 'Processing' },
  shipped: { color: 'text-indigo-600', bg: 'bg-indigo-100', label: 'Shipped' },
  delivered: { color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered' },
  cancelled: { color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled' },
}

export default function OrderDetailPage() {
  const params = useParams()
  const order = orders.find((o) => o.id === params.id)

  if (!order) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-3xl font-bold">Order not found</h1>
      </div>
    )
  }

  const currentStatus = statusConfig[order.status]
  const currentStepIndex = statusSteps.findIndex((s) => s.status === order.status)

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 text-luxury-gray hover:text-rose-500 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Orders</span>
          </Link>
        </motion.div>

        {/* Order Header */}
        <motion.div
          className="bg-white dark:bg-luxury-dark rounded-2xl p-6 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="font-serif text-2xl font-bold">Order {order.id}</h1>
                <Badge
                  variant={
                    order.status === 'delivered'
                      ? 'success'
                      : order.status === 'shipped'
                      ? 'info'
                      : order.status === 'cancelled'
                      ? 'danger'
                      : 'warning'
                  }
                >
                  {currentStatus.label}
                </Badge>
              </div>
              <p className="text-luxury-gray text-sm">
                Placed on {new Date(order.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
            <div className="flex gap-2">
              <button className="p-2.5 rounded-xl bg-cream-50 dark:bg-luxury-black hover:bg-rose-100 transition-colors">
                <Printer size={18} />
              </button>
              <button className="p-2.5 rounded-xl bg-cream-50 dark:bg-luxury-black hover:bg-rose-100 transition-colors">
                <Download size={18} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Tracking Timeline */}
        {order.status !== 'cancelled' && (
          <motion.div
            className="bg-white dark:bg-luxury-dark rounded-2xl p-6 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-serif text-lg font-bold mb-6">Order Status</h2>
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-cream-100 dark:bg-luxury-black">
                <div
                  className="h-full bg-rose-500 transition-all duration-500"
                  style={{
                    width: `${(currentStepIndex / (statusSteps.length - 1)) * 100}%`,
                  }}
                />
              </div>

              {/* Steps */}
              <div className="relative flex justify-between">
                {statusSteps.map((step, i) => {
                  const StepIcon = step.icon
                  const isCompleted = i <= currentStepIndex
                  const isCurrent = i === currentStepIndex

                  return (
                    <div key={step.status} className="flex flex-col items-center">
                      <div
                        className={cn(
                          'w-10 h-10 rounded-full flex items-center justify-center z-10 transition-colors',
                          isCompleted
                            ? 'bg-rose-500 text-white'
                            : 'bg-cream-100 dark:bg-luxury-black text-luxury-gray'
                        )}
                      >
                        <StepIcon size={18} />
                      </div>
                      <span
                        className={cn(
                          'text-xs mt-2 font-medium',
                          isCompleted ? 'text-luxury-black dark:text-white' : 'text-luxury-gray'
                        )}
                      >
                        {step.label}
                      </span>
                      {isCurrent && order.trackingNumber && (
                        <span className="text-xs text-rose-500 mt-1">
                          {order.trackingNumber}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Order Items */}
          <motion.div
            className="lg:col-span-2 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6">
              <h2 className="font-serif text-lg font-bold mb-6">Order Items</h2>
              <div className="space-y-4">
                {order.items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 pb-4 border-b border-luxury-black/5 last:border-0 last:pb-0"
                  >
                    <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-cream-50">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/product/${item.product.id}`}>
                        <h3 className="font-medium hover:text-rose-500 transition-colors line-clamp-1">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-luxury-gray">{item.product.brand}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm text-luxury-gray">Qty: {item.quantity}</span>
                        <span className="font-medium">
                          {formatPrice(item.product.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6">
              <h2 className="font-serif text-lg font-bold mb-4 flex items-center gap-2">
                <MapPin size={18} />
                Shipping Address
              </h2>
              <div className="space-y-1">
                <p className="font-medium">{order.shippingAddress.fullName}</p>
                <p className="text-luxury-gray">{order.shippingAddress.street}</p>
                <p className="text-luxury-gray">
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p className="text-luxury-gray">{order.shippingAddress.country}</p>
                <p className="text-luxury-gray mt-2">{order.shippingAddress.phone}</p>
              </div>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-6 sticky top-32">
              <h2 className="font-serif text-lg font-bold mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Subtotal</span>
                  <span>{formatPrice(order.total)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-luxury-gray">Tax</span>
                  <span>{formatPrice(order.total * 0.08)}</span>
                </div>
                <div className="border-t border-luxury-black/5 pt-3">
                  <div className="flex justify-between">
                    <span className="font-medium">Total</span>
                    <span className="font-serif text-xl font-bold">{formatPrice(order.total * 1.08)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-cream-50 dark:bg-luxury-black rounded-xl">
                  <CreditCard size={18} className="text-luxury-gray" />
                  <div>
                    <p className="text-sm font-medium">{order.paymentMethod}</p>
                    <p className="text-xs text-luxury-gray">**** **** **** 4242</p>
                  </div>
                </div>

                {order.status === 'delivered' && (
                  <Button variant="outline" fullWidth>
                    Write a Review
                  </Button>
                )}

                {order.status === 'shipped' && (
                  <Button fullWidth>
                    <Truck size={18} className="mr-2" />
                    Track Package
                  </Button>
                )}

                <Button variant="outline" fullWidth>
                  <Download size={18} className="mr-2" />
                  Download Invoice
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
