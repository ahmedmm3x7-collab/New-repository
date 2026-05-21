'use client'

import { motion } from 'framer-motion'
import { products, orders, currentUser } from '@/data/products'
import {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  Eye,
} from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import Link from 'next/link'

const stats = [
  {
    title: 'Total Revenue',
    value: '$124,592',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
    color: 'bg-green-100 text-green-600',
  },
  {
    title: 'Total Orders',
    value: '1,429',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingBag,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Total Customers',
    value: '3,847',
    change: '+15.3%',
    trend: 'up',
    icon: Users,
    color: 'bg-rose-100 text-rose-600',
  },
  {
    title: 'Avg. Order Value',
    value: '$87.20',
    change: '-2.1%',
    trend: 'down',
    icon: TrendingUp,
    color: 'bg-amber-100 text-amber-600',
  },
]

// Mock chart data
const weeklyData = [
  { day: 'Mon', revenue: 4200, orders: 45 },
  { day: 'Tue', revenue: 5800, orders: 62 },
  { day: 'Wed', revenue: 4900, orders: 51 },
  { day: 'Thu', revenue: 7200, orders: 78 },
  { day: 'Fri', revenue: 6500, orders: 69 },
  { day: 'Sat', revenue: 8900, orders: 95 },
  { day: 'Sun', revenue: 7600, orders: 82 },
]

const recentOrders = orders.slice(0, 5)

const topProducts = [...products]
  .sort((a, b) => b.reviewCount - a.reviewCount)
  .slice(0, 5)

export default function AdminDashboard() {
  const maxRevenue = Math.max(...weeklyData.map((d) => d.revenue))

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold text-luxury-black dark:text-white">
            Dashboard
          </h1>
          <p className="text-luxury-gray mt-1">Welcome back, {currentUser.name}</p>
        </div>
        <div className="flex gap-2">
          {['24h', '7d', '30d', '90d'].map((range) => (
            <button
              key={range}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                range === '7d'
                  ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black'
                  : 'bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-luxury-black hover:text-white'
              }`}
            >
              {range === '24h' ? '24 Hours' : range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : '90 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={22} />
              </div>
              <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold font-serif text-luxury-black dark:text-white">{stat.value}</p>
            <p className="text-sm text-luxury-gray mt-1">{stat.title}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <motion.div
          className="lg:col-span-2 bg-white dark:bg-luxury-dark rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold">Revenue Overview</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="text-sm text-luxury-gray">Revenue</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-400" />
                <span className="text-sm text-luxury-gray">Orders</span>
              </div>
            </div>
          </div>

          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-between gap-3">
              {weeklyData.map((data, i) => {
                const height = (data.revenue / maxRevenue) * 100
                return (
                  <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative group">
                      <div
                        className="w-full bg-gradient-to-t from-rose-400 to-rose-300 rounded-t-lg transition-all duration-500 hover:from-rose-500 hover:to-rose-400"
                        style={{ height: `${height}%` }}
                      />
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-luxury-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${data.revenue.toLocaleString()}
                      </div>
                    </div>
                    <span className="text-xs text-luxury-gray">{data.day}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Recent Orders */}
        <motion.div
          className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-rose-500 hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 bg-cream-50 dark:bg-luxury-black rounded-xl"
              >
                <div>
                  <p className="font-medium text-sm">{order.id}</p>
                  <p className="text-xs text-luxury-gray">
                    {order.items.length} items · {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatPrice(order.total)}</p>
                  <span
                    className={cn(
                      'text-xs px-2 py-0.5 rounded-full',
                      order.status === 'delivered'
                        ? 'bg-green-100 text-green-700'
                        : order.status === 'shipped'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-amber-100 text-amber-700'
                    )}
                  >
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Products & Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-8 mt-8">
        <motion.div
          className="lg:col-span-2 bg-white dark:bg-luxury-dark rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold">Top Products</h2>
            <Link href="/admin/products" className="text-sm text-rose-500 hover:underline">
              View All
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-cream-50 dark:bg-luxury-black">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium">Product</th>
                  <th className="text-left px-4 py-3 text-sm font-medium">Price</th>
                  <th className="text-left px-4 py-3 text-sm font-medium">Sales</th>
                  <th className="text-left px-4 py-3 text-sm font-medium">Stock</th>
                  <th className="text-left px-4 py-3 text-sm font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr key={product.id} className="border-t border-luxury-black/5">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <span className="font-medium text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3 text-sm">{product.reviewCount}</td>
                    <td className="px-4 py-3 text-sm">{product.stock}</td>
                    <td className="px-4 py-3">
                      <span
                        className={cn(
                          'text-xs px-2 py-0.5 rounded-full',
                          product.stock > 20
                            ? 'bg-green-100 text-green-700'
                            : product.stock > 0
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-red-100 text-red-700'
                        )}
                      >
                        {product.stock > 20 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="font-serif text-xl font-bold">Quick Actions</h2>
          {[
            { label: 'Add New Product', icon: Package, href: '/admin/products', color: 'bg-rose-500' },
            { label: 'View Orders', icon: ShoppingBag, href: '/admin/orders', color: 'bg-blue-500' },
            { label: 'Customer List', icon: Users, href: '/admin/customers', color: 'bg-green-500' },
            { label: 'View Reports', icon: TrendingUp, href: '/admin/analytics', color: 'bg-amber-500' },
          ].map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="flex items-center gap-4 p-4 bg-white dark:bg-luxury-dark rounded-2xl hover:shadow-lg transition-shadow"
            >
              <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                <action.icon size={22} className="text-white" />
              </div>
              <span className="font-medium">{action.label}</span>
              <ArrowUpRight size={18} className="ml-auto text-luxury-gray" />
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
