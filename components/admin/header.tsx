'use client'

import { useState } from 'react'
import { Search, Bell, Menu, X } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function AdminHeader() {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 bg-white dark:bg-luxury-dark border-b border-luxury-black/5 dark:border-white/5 z-40">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 rounded-lg hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Search */}
        <div className="flex-1 max-w-md mx-4 hidden sm:block">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-gray" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 rounded-full bg-cream-50 dark:bg-luxury-black border-none focus:outline-none focus:ring-2 focus:ring-rose-400 text-sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors">
            <Bell size={20} className="text-luxury-gray" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
          </button>
          <div className="flex items-center gap-3 pl-3 border-l border-luxury-black/10">
            <div className="relative w-9 h-9 rounded-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                alt="Admin"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium">Sarah Mitchell</p>
              <p className="text-xs text-luxury-gray">Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
