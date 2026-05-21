'use client'

import { motion } from 'framer-motion'
import { orders } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Package, Truck, CheckCircle, Clock, ChevronRight } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'

const statusConfig = {
  pending: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-100', label: 'Pending' },
  processing: { icon: Package, color: 'text-blue-500', bg: 'bg-blue-100', label: 'Processing' },
  shipped: { icon: Truck, color: 'text-indigo-500', bg: 'bg-indigo-100', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100', label: 'Delivered' },
  cancelled: { icon: Clock, color: 'text-red-500', bg: 'bg-red-100', label: 'Cancelled' },
}

export default function OrdersPage() {
  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-serif text-4xl font-bold text-luxury-black dark:text-white mb-2">
            My Orders
          </h1>
          <p className="text-luxury-gray">Track and manage your orders</p>
        </motion.div>

        <div className="space-y-4">
          {orders.map((order, i) => {
            const status = statusConfig[order.status]
            const StatusIcon = status.icon

            return (
              <motion.div
                key={order.id}
                className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                  <div>
                    <p className="text-sm text-luxury-gray">Order #{order.id}</p>
                    <p className="text-sm text-luxury-gray">
                      Placed on {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${status.bg}`}>
                    <StatusIcon size={16} className={status.color} />
                    <span className={`text-sm font-medium ${status.color}`}>{status.label}</span>
                  </div>
                </div>

                {/* Items */}
                <div className="space-y-3 mb-4">
                  {order.items.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
                        <p className="text-sm text-luxury-gray">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-medium text-sm">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-4 border-t border-luxury-black/5">
                  <div>
                    <p className="text-sm text-luxury-gray">Total</p>
                    <p className="font-serif text-xl font-bold">{formatPrice(order.total)}</p>
                  </div>
                  <div className="flex gap-2">
                    {order.trackingNumber && (
                      <Button variant="outline" size="sm">
                        <Truck size={16} className="mr-2" />
                        Track Order
                      </Button>
                    )}
                    <Link href={`/orders/${order.id}`}>
                      <Button size="sm">
                        View Details
                        <ChevronRight size={16} className="ml-1" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
