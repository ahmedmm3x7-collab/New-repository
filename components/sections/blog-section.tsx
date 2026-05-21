'use client'

import { motion } from 'framer-motion'
import { blogPosts } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function BlogSection() {
  return (
    <section className="py-24 bg-cream-50 dark:bg-luxury-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Beauty Journal</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mt-2">
              Latest from Our Blog
            </h2>
          </div>
          <Link href="/blog">
            <Button variant="outline" className="group">
              View All Articles
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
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
                <h3 className="font-serif text-lg font-medium text-luxury-black dark:text-white group-hover:text-rose-500 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-luxury-gray dark:text-white/60 mt-2 line-clamp-2">
                  {post.excerpt}
                </p>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
