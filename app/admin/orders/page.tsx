'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { orders } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  Filter,
  Eye,
  Truck,
  Package,
  CheckCircle,
  Clock,
  XCircle,
  ChevronDown,
  Download,
  MoreHorizontal,
} from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import Link from 'next/link'

const statusConfig = {
  pending: { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-100', label: 'Pending' },
  processing: { icon: Package, color: 'text-blue-600', bg: 'bg-blue-100', label: 'Processing' },
  shipped: { icon: Truck, color: 'text-indigo-600', bg: 'bg-indigo-100', label: 'Shipped' },
  delivered: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-100', label: 'Delivered' },
  cancelled: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-100', label: 'Cancelled' },
}

export default function AdminOrders() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [dateFilter, setDateFilter] = useState('all')
  const [selectedOrders, setSelectedOrders] = useState<string[]>([])

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.shippingAddress.fullName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const toggleSelectAll = () => {
    if (selectedOrders.length === filteredOrders.length) {
      setSelectedOrders([])
    } else {
      setSelectedOrders(filteredOrders.map((o) => o.id))
    }
  }

  const toggleSelect = (id: string) => {
    setSelectedOrders((prev) =>
      prev.includes(id) ? prev.filter((o) => o !== id) : [...prev, id]
    )
  }

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold">Orders</h1>
          <p className="text-luxury-gray mt-1">Manage and track all orders</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Download size={16} className="mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Total Orders', value: orders.length, color: 'bg-luxury-black text-white' },
          { label: 'Pending', value: orders.filter((o) => o.status === 'pending').length, color: 'bg-amber-100 text-amber-700' },
          { label: 'Processing', value: orders.filter((o) => o.status === 'processing').length, color: 'bg-blue-100 text-blue-700' },
          { label: 'Shipped', value: orders.filter((o) => o.status === 'shipped').length, color: 'bg-indigo-100 text-indigo-700' },
          { label: 'Delivered', value: orders.filter((o) => o.status === 'delivered').length, color: 'bg-green-100 text-green-700' },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className={`${stat.color} rounded-2xl p-4`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-2xl font-bold font-serif">{stat.value}</p>
            <p className="text-sm opacity-80">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-luxury-dark rounded-2xl p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-gray" />
            <input
              type="text"
              placeholder="Search by order ID or customer name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white dark:bg-luxury-dark rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-50 dark:bg-luxury-black">
              <tr>
                <th className="text-left px-6 py-4">
                  <input
                    type="checkbox"
                    checked={selectedOrders.length === filteredOrders.length && filteredOrders.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-luxury-black/20"
                  />
                </th>
                <th className="text-left px-6 py-4 text-sm font-medium">Order ID</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Customer</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Date</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Items</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Total</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Status</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Payment</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map((order, i) => {
                const status = statusConfig[order.status]
                const StatusIcon = status.icon
                return (
                  <motion.tr
                    key={order.id}
                    className="border-t border-luxury-black/5 hover:bg-cream-50 dark:hover:bg-luxury-black/50 transition-colors"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id)}
                        onChange={() => toggleSelect(order.id)}
                        className="w-4 h-4 rounded border-luxury-black/20"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <span className="font-medium text-sm">{order.id}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-sm">{order.shippingAddress.fullName}</p>
                        <p className="text-xs text-luxury-gray">{order.shippingAddress.city}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-luxury-gray">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {order.items.reduce((sum, item) => sum + item.quantity, 0)} items
                    </td>
                    <td className="px-6 py-4 font-medium">{formatPrice(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        <StatusIcon size={12} />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">{order.paymentMethod}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Link href={`/orders/${order.id}`}>
                          <button className="p-2 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-lg transition-colors">
                            <Eye size={16} />
                          </button>
                        </Link>
                        <button className="p-2 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-lg transition-colors">
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
