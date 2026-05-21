'use client'

import { motion } from 'framer-motion'
import {
  DollarSign,
  ShoppingBag,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'

// Mock chart data
const salesData = [
  { month: 'Jan', revenue: 12400, orders: 145 },
  { month: 'Feb', revenue: 15600, orders: 178 },
  { month: 'Mar', revenue: 18900, orders: 210 },
  { month: 'Apr', revenue: 16700, orders: 195 },
  { month: 'May', revenue: 21300, orders: 245 },
  { month: 'Jun', revenue: 24500, orders: 289 },
  { month: 'Jul', revenue: 22800, orders: 267 },
]

const categoryData = [
  { name: 'Skincare', value: 45, color: '#FF5C85' },
  { name: 'Haircare', value: 30, color: '#C9A96E' },
  { name: 'Body Care', value: 25, color: '#D4B896' },
]

const topProducts = [
  { name: 'Radiance Vitamin C Serum', sales: 2341, revenue: 159188 },
  { name: 'Sun Shield SPF 50', sales: 3245, revenue: 155760 },
  { name: 'Overnight Lip Mask', sales: 4521, revenue: 126588 },
  { name: 'Hydra Glow Moisturizer', sales: 1892, revenue: 98384 },
  { name: 'Retinol Renewal Night Cream', sales: 2103, revenue: 151416 },
]

const stats = [
  {
    title: 'Total Revenue',
    value: '$132,200',
    change: '+12.5%',
    trend: 'up',
    icon: DollarSign,
  },
  {
    title: 'Total Orders',
    value: '1,529',
    change: '+8.2%',
    trend: 'up',
    icon: ShoppingBag,
  },
  {
    title: 'New Customers',
    value: '384',
    change: '+15.3%',
    trend: 'up',
    icon: Users,
  },
  {
    title: 'Conversion Rate',
    value: '3.24%',
    change: '-0.8%',
    trend: 'down',
    icon: TrendingUp,
  },
]

export default function AdminAnalytics() {
  const maxRevenue = Math.max(...salesData.map((d) => d.revenue))

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-3xl font-bold">Analytics</h1>
        <p className="text-luxury-gray mt-1">Track your business performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
                <stat.icon size={22} className="text-rose-500" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend === 'up' ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {stat.change}
              </div>
            </div>
            <p className="text-2xl font-bold font-serif">{stat.value}</p>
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
            <select className="px-3 py-1.5 rounded-lg border border-luxury-black/10 dark:border-white/10 text-sm bg-transparent">
              <option>Last 7 Months</option>
              <option>Last Year</option>
            </select>
          </div>

          {/* Custom Bar Chart */}
          <div className="relative h-64">
            <div className="absolute inset-0 flex items-end justify-between gap-4">
              {salesData.map((data, i) => {
                const height = (data.revenue / maxRevenue) * 100
                return (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative group">
                      <div
                        className="w-full bg-gradient-to-t from-rose-400 to-rose-300 rounded-t-lg transition-all duration-500 hover:from-rose-500 hover:to-rose-400"
                        style={{ height: `${height}%` }}
                      />
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-luxury-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        ${(data.revenue / 1000).toFixed(1)}k
                      </div>
                    </div>
                    <span className="text-xs text-luxury-gray">{data.month}</span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-6 pt-6 border-t border-luxury-black/5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-400" />
              <span className="text-sm text-luxury-gray">Revenue</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-400" />
              <span className="text-sm text-luxury-gray">Orders</span>
            </div>
          </div>
        </motion.div>

        {/* Category Distribution */}
        <motion.div
          className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="font-serif text-xl font-bold mb-6">Sales by Category</h2>

          {/* Custom Donut Chart */}
          <div className="relative w-48 h-48 mx-auto mb-6">
            <svg viewBox="0 0 100 100" className="transform -rotate-90">
              {categoryData.reduce(
                (acc, category, i) => {
                  const startAngle = acc.total
                  const endAngle = startAngle + (category.value / 100) * 360
                  const startRad = (startAngle * Math.PI) / 180
                  const endRad = (endAngle * Math.PI) / 180
                  const x1 = 50 + 40 * Math.cos(startRad)
                  const y1 = 50 + 40 * Math.sin(startRad)
                  const x2 = 50 + 40 * Math.cos(endRad)
                  const y2 = 50 + 40 * Math.sin(endRad)
                  const largeArc = endAngle - startAngle > 180 ? 1 : 0

                  acc.paths.push(
                    <path
                      key={category.name}
                      d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                      fill={category.color}
                      className="hover:opacity-80 transition-opacity cursor-pointer"
                    />
                  )
                  acc.total = endAngle
                  return acc
                },
                { paths: [] as JSX.Element[], total: 0 }
              ).paths}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-2xl font-bold">100%</p>
                <p className="text-xs text-luxury-gray">Total</p>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-3">
            {categoryData.map((category) => (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                  <span className="text-sm">{category.name}</span>
                </div>
                <span className="text-sm font-medium">{category.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Products Table */}
      <motion.div
        className="bg-white dark:bg-luxury-dark rounded-2xl p-6 mt-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="font-serif text-xl font-bold mb-6">Top Selling Products</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-50 dark:bg-luxury-black">
              <tr>
                <th className="text-left px-6 py-4 text-sm font-medium">Product</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Units Sold</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Revenue</th>
                <th className="text-left px-6 py-4 text-sm font-medium">Performance</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, i) => {
                const maxSales = topProducts[0].sales
                const percentage = (product.sales / maxSales) * 100
                return (
                  <tr key={product.name} className="border-t border-luxury-black/5">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-full bg-cream-100 dark:bg-luxury-black flex items-center justify-center text-sm font-bold">
                          {i + 1}
                        </span>
                        <span className="font-medium text-sm">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">{product.sales.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm font-medium">
                      ${product.revenue.toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-cream-100 dark:bg-luxury-black rounded-full overflow-hidden">
                          <div
                            className="h-full bg-rose-500 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                        <span className="text-sm text-luxury-gray">{percentage.toFixed(0)}%</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}
