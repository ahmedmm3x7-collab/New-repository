'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  Sun,
  Moon,
  Sparkles,
} from 'lucide-react'
import { useCartStore } from '@/hooks/useCartStore'
import { useWishlistStore } from '@/hooks/useWishlistStore'
import { useThemeStore } from '@/hooks/useThemeStore'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/categories', label: 'Categories' },
  { href: '/quiz', label: 'Beauty Quiz' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const pathname = usePathname()
  const cartItems = useCartStore((state) => state.items)
  const wishlistItems = useWishlistStore((state) => state.items)
  const { isDark, toggleTheme } = useThemeStore()
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <motion.header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-white/90 dark:bg-luxury-black/90 backdrop-blur-xl shadow-sm'
            : 'bg-transparent'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Top Bar */}
        <div className="bg-luxury-black text-white text-xs py-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center items-center">
            <span className="flex items-center gap-2">
              <Sparkles size={14} className="text-rose-300" />
              Free shipping on orders over $50 | Use code WELCOME20 for 20% off
            </span>
          </div>
        </div>

        {/* Main Navbar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-200 to-nude-300 flex items-center justify-center">
                <Sparkles size={20} className="text-luxury-black" />
              </div>
              <span className="font-serif text-2xl font-bold text-luxury-black dark:text-white hidden sm:block">
                LuxBeauty
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'relative text-sm font-medium transition-colors duration-300',
                    pathname === link.href
                      ? 'text-rose-500'
                      : 'text-luxury-black dark:text-white hover:text-rose-500'
                  )}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rose-500"
                      layoutId="navbar-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors"
              >
                <Search size={20} className="text-luxury-black dark:text-white" />
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors hidden sm:block"
              >
                {isDark ? (
                  <Sun size={20} className="text-amber-400" />
                ) : (
                  <Moon size={20} className="text-luxury-black" />
                )}
              </button>

              <Link
                href="/wishlist"
                className="relative p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors"
              >
                <Heart size={20} className="text-luxury-black dark:text-white" />
                {wishlistItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                    {wishlistItems.length}
                  </span>
                )}
              </Link>

              <Link
                href="/cart"
                className="relative p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors"
              >
                <ShoppingBag size={20} className="text-luxury-black dark:text-white" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-xs rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              <Link
                href="/profile"
                className="p-2 rounded-full hover:bg-cream-100 dark:hover:bg-luxury-dark transition-colors hidden sm:block"
              >
                <User size={20} className="text-luxury-black dark:text-white" />
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-white/95 dark:bg-luxury-black/95 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-3xl mx-auto px-4 pt-32">
              <div className="relative">
                <Search size={24} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" />
                <input
                  type="text"
                  placeholder="Search for products, brands, ingredients..."
                  className="w-full pl-14 pr-4 py-4 text-xl bg-transparent border-b-2 border-luxury-black dark:border-white focus:outline-none focus:border-rose-500 transition-colors text-luxury-black dark:text-white placeholder:text-luxury-gray"
                  autoFocus
                />
                <button
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:bg-cream-100 dark:hover:bg-luxury-dark rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="mt-8">
                <p className="text-sm text-luxury-gray mb-4">Popular Searches</p>
                <div className="flex flex-wrap gap-2">
                  {['Vitamin C Serum', 'Retinol', 'Hyaluronic Acid', 'Sunscreen', 'Hair Mask', 'Body Butter'].map((term) => (
                    <button
                      key={term}
                      className="px-4 py-2 rounded-full bg-cream-100 dark:bg-luxury-dark text-sm hover:bg-rose-100 dark:hover:bg-rose-900/30 transition-colors"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-white dark:bg-luxury-black pt-24"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      'text-2xl font-serif font-medium',
                      pathname === link.href ? 'text-rose-500' : 'text-luxury-black dark:text-white'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
