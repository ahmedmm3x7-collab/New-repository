'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { currentUser } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Search,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Star,
  MoreHorizontal,
  Filter,
} from 'lucide-react'
import Image from 'next/image'

// Mock customers data
const customers = [
  currentUser,
  {
    id: 'u2',
    name: 'Emily Richardson',
    email: 'emily@example.com',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
    skinType: 'dry',
    hairType: 'straight',
    points: 2340,
    orders: 12,
    totalSpent: 1567,
    status: 'active',
    createdAt: '2023-08-15',
  },
  {
    id: 'u3',
    name: 'Jessica Liu',
    email: 'jessica@example.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80',
    skinType: 'sensitive',
    hairType: 'curly',
    points: 1890,
    orders: 8,
    totalSpent: 923,
    status: 'active',
    createdAt: '2023-10-22',
  },
  {
    id: 'u4',
    name: 'Amanda Brooks',
    email: 'amanda@example.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
    skinType: 'oily',
    hairType: 'wavy',
    points: 3450,
    orders: 18,
    totalSpent: 2341,
    status: 'vip',
    createdAt: '2023-05-10',
  },
  {
    id: 'u5',
    name: 'Michelle Torres',
    email: 'michelle@example.com',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80',
    skinType: 'combination',
    hairType: 'coily',
    points: 890,
    orders: 4,
    totalSpent: 456,
    status: 'active',
    createdAt: '2024-01-05',
  },
]

export default function AdminCustomers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || customer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-bold">Customers</h1>
          <p className="text-luxury-gray mt-1">Manage your customer base</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Mail size={16} className="mr-2" />
            Email All
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Customers', value: customers.length, color: 'bg-luxury-black text-white' },
          { label: 'Active', value: customers.filter((c) => c.status === 'active').length, color: 'bg-green-100 text-green-700' },
          { label: 'VIP', value: customers.filter((c) => c.status === 'vip').length, color: 'bg-amber-100 text-amber-700' },
          { label: 'Avg. Orders', value: '9.2', color: 'bg-blue-100 text-blue-700' },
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
              placeholder="Search customers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="vip">VIP</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer, i) => (
          <motion.div
            key={customer.id}
            className="bg-white dark:bg-luxury-dark rounded-2xl p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="relative w-14 h-14 rounded-full overflow-hidden">
                  <Image
                    src={customer.avatar || ''}
                    alt={customer.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-medium">{customer.name}</h3>
                  <p className="text-sm text-luxury-gray">{customer.email}</p>
                </div>
              </div>
              <Badge
                variant={customer.status === 'vip' ? 'warning' : 'success'}
                className="capitalize"
              >
                {customer.status}
              </Badge>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-cream-50 dark:bg-luxury-black rounded-xl p-3">
                <div className="flex items-center gap-2 text-luxury-gray mb-1">
                  <ShoppingBag size={14} />
                  <span className="text-xs">Orders</span>
                </div>
                <p className="font-bold text-lg">{(customer as any).orders || 0}</p>
              </div>
              <div className="bg-cream-50 dark:bg-luxury-black rounded-xl p-3">
                <div className="flex items-center gap-2 text-luxury-gray mb-1">
                  <Star size={14} />
                  <span className="text-xs">Points</span>
                </div>
                <p className="font-bold text-lg">{customer.points}</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-luxury-gray">
                <span className="capitalize">Skin: {customer.skinType}</span>
                <span>|</span>
                <span className="capitalize">Hair: {customer.hairType}</span>
              </div>
              <p className="text-luxury-gray">
                Member since {new Date(customer.createdAt).getFullYear()}
              </p>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-luxury-black/5">
              <button className="flex-1 py-2 text-sm text-center rounded-xl bg-cream-50 dark:bg-luxury-black hover:bg-rose-100 dark:hover:bg-rose-900/20 transition-colors">
                View Profile
              </button>
              <button className="p-2 rounded-xl bg-cream-50 dark:bg-luxury-black hover:bg-rose-100 dark:hover:bg-rose-900/20 transition-colors">
                <Mail size={16} />
              </button>
              <button className="p-2 rounded-xl bg-cream-50 dark:bg-luxury-black hover:bg-rose-100 dark:hover:bg-rose-900/20 transition-colors">
                <MoreHorizontal size={16} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
