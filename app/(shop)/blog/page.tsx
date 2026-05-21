'use client'

import { motion } from 'framer-motion'
import { blogPosts } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { Clock, ArrowRight, Search } from 'lucide-react'
import { useState } from 'react'

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', ...Array.from(new Set(blogPosts.map((p) => p.category)))]

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Beauty Journal</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mt-2 mb-4">
            Our Blog
          </h1>
          <p className="text-luxury-gray dark:text-white/60 max-w-2xl mx-auto">
            Expert tips, ingredient deep-dives, and the latest in beauty science.
          </p>
        </motion.div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-luxury-gray" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full bg-white dark:bg-luxury-dark border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black'
                    : 'bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-luxury-black hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link href={`/blog/${filteredPosts[0].slug}`}>
              <div className="group relative rounded-3xl overflow-hidden aspect-[21/9] cursor-pointer">
                <Image
                  src={filteredPosts[0].image}
                  alt={filteredPosts[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-center p-8 lg:p-16 max-w-2xl">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium w-fit mb-4">
                    {filteredPosts[0].category}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4 group-hover:text-rose-300 transition-colors">
                    {filteredPosts[0].title}
                  </h2>
                  <p className="text-white/70 mb-4 line-clamp-2">{filteredPosts[0].excerpt}</p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden">
                      <Image
                        src={filteredPosts[0].authorAvatar || ''}
                        alt={filteredPosts[0].author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{filteredPosts[0].author}</p>
                      <p className="text-white/60 text-xs flex items-center gap-1">
                        <Clock size={12} />
                        {filteredPosts[0].readTime} min read
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.slice(1).map((post, i) => (
            <motion.article
              key={post.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm text-luxury-gray mb-2">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime} min read
                  </span>
                </div>
                <h3 className="font-serif text-xl font-medium text-luxury-black dark:text-white group-hover:text-rose-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-luxury-gray dark:text-white/60 mt-2 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-3 mt-4">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden">
                    <Image
                      src={post.authorAvatar || ''}
                      alt={post.author}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="text-sm">{post.author}</span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  )
}
