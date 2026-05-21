'use client'

import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { blogPosts, products } from '@/data/products'
import { ProductCard } from '@/components/product/product-card'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Clock, Calendar, Share2, Heart, MessageCircle, Bookmark } from 'lucide-react'
import { useState } from 'react'

export default function BlogPostPage() {
  const params = useParams()
  const post = blogPosts.find((p) => p.slug === params.slug)
  const [isLiked, setIsLiked] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)

  if (!post) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h1 className="font-serif text-3xl font-bold">Article not found</h1>
      </div>
    )
  }

  // Related products based on post category
  const relatedProducts = products
    .filter((p) => {
      if (post.category === 'Skincare') return p.category === 'skincare'
      if (post.category === 'Haircare') return p.category === 'haircare'
      if (post.category === 'Ingredients') return p.category === 'skincare'
      return true
    })
    .slice(0, 3)

  // Related posts
  const relatedPosts = blogPosts.filter((p) => p.id !== post.id).slice(0, 3)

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
            href="/blog"
            className="inline-flex items-center gap-2 text-luxury-gray hover:text-rose-500 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Blog</span>
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-sm font-medium">
              {post.category}
            </span>
            <span className="text-sm text-luxury-gray flex items-center gap-1">
              <Clock size={14} />
              {post.readTime} min read
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury-black dark:text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-luxury-gray dark:text-white/70 mb-8 leading-relaxed">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
              <div className="relative w-14 h-14 rounded-full overflow-hidden">
                <Image
                  src={post.authorAvatar || ''}
                  alt={post.author}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-medium">{post.author}</p>
                <p className="text-sm text-luxury-gray flex items-center gap-1">
                  <Calendar size={14} />
                  {new Date(post.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className={`p-3 rounded-full transition-colors ${
                  isLiked
                    ? 'bg-rose-100 text-rose-500'
                    : 'bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-rose-100 hover:text-rose-500'
                }`}
              >
                <Heart size={20} className={isLiked ? 'fill-rose-500' : ''} />
              </button>
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`p-3 rounded-full transition-colors ${
                  isBookmarked
                    ? 'bg-amber-100 text-amber-500'
                    : 'bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-amber-100 hover:text-amber-500'
                }`}
              >
                <Bookmark size={20} className={isBookmarked ? 'fill-amber-500' : ''} />
              </button>
              <button className="p-3 rounded-full bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-blue-100 hover:text-blue-500 transition-colors">
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Featured Image */}
        <motion.div
          className="relative aspect-[16/9] rounded-3xl overflow-hidden mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </motion.div>

        {/* Content */}
        <motion.article
          className="prose prose-lg max-w-none dark:prose-invert mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="bg-white dark:bg-luxury-dark rounded-2xl p-8 sm:p-12">
            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90 mb-6 first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-rose-500 first-letter:mr-1 first-letter:float-left">
              {post.content}
            </p>

            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90 mb-6">
              Building the perfect skincare routine starts with understanding your skin type and concerns. 
              Whether you have dry, oily, combination, or sensitive skin, there are specific ingredients 
              and products that work best for your unique needs.
            </p>

            <h2 className="font-serif text-2xl font-bold mt-12 mb-4">Understanding Your Skin Type</h2>
            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90 mb-6">
              Before diving into products, it is essential to identify your skin type. This foundational 
              knowledge will guide every product choice you make. Take our Beauty Quiz to get a 
              personalized analysis of your skin and hair profile.
            </p>

            <div className="bg-rose-50 dark:bg-rose-900/20 rounded-2xl p-6 my-8 border-l-4 border-rose-500">
              <h3 className="font-serif text-xl font-bold mb-2 text-rose-700 dark:text-rose-300">
                Pro Tip
              </h3>
              <p className="text-rose-600 dark:text-rose-200">
                Always patch test new products on a small area of skin before applying to your entire face. 
                Wait 24-48 hours to check for any adverse reactions.
              </p>
            </div>

            <h2 className="font-serif text-2xl font-bold mt-12 mb-4">The Essential Steps</h2>
            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90 mb-6">
              A complete skincare routine typically includes cleansing, treating, moisturizing, and protecting. 
              Each step serves a specific purpose and builds upon the previous one to create a comprehensive 
              approach to skin health.
            </p>

            <ul className="space-y-3 mb-8">
              {[
                'Cleanse - Remove dirt, oil, and impurities',
                'Treat - Apply serums and active ingredients',
                'Moisturize - Lock in hydration and nutrients',
                'Protect - Use SPF daily, rain or shine',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0 text-sm font-bold text-rose-500">
                    {i + 1}
                  </span>
                  <span className="text-lg">{step}</span>
                </li>
              ))}
            </ul>

            <h2 className="font-serif text-2xl font-bold mt-12 mb-4">Key Ingredients to Look For</h2>
            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90 mb-6">
              Depending on your skin concerns, certain ingredients can make a significant difference. 
              Here are some powerhouse ingredients and what they do:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {[
                { name: 'Vitamin C', benefit: 'Brightening & Antioxidant protection' },
                { name: 'Retinol', benefit: 'Anti-aging & Cell turnover' },
                { name: 'Hyaluronic Acid', benefit: 'Deep hydration & Plumping' },
                { name: 'Niacinamide', benefit: 'Pore minimizing & Barrier repair' },
                { name: 'Ceramides', benefit: 'Moisture retention & Protection' },
                { name: 'Peptides', benefit: 'Collagen boosting & Firming' },
              ].map((ingredient) => (
                <div
                  key={ingredient.name}
                  className="bg-cream-50 dark:bg-luxury-black rounded-xl p-4"
                >
                  <h4 className="font-medium mb-1">{ingredient.name}</h4>
                  <p className="text-sm text-luxury-gray">{ingredient.benefit}</p>
                </div>
              ))}
            </div>

            <p className="text-lg leading-relaxed text-luxury-black dark:text-white/90">
              Remember, consistency is key when it comes to skincare. Results typically take 4-6 weeks 
              to become visible, so be patient and stick with your routine. Start with the basics and 
              gradually introduce new products one at a time.
            </p>
          </div>
        </motion.article>

        {/* Tags */}
        <motion.div
          className="flex flex-wrap gap-2 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-2 rounded-full bg-white dark:bg-luxury-dark text-sm text-luxury-gray capitalize"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h2 className="font-serif text-2xl font-bold mb-6">Products Mentioned</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              {relatedProducts.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Comments Section */}
        <motion.div
          className="bg-white dark:bg-luxury-dark rounded-2xl p-8 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="font-serif text-2xl font-bold mb-6 flex items-center gap-2">
            <MessageCircle size={24} />
            Comments (3)
          </h2>

          <div className="space-y-6 mb-8">
            {[
              {
                name: 'Sarah M.',
                avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
                date: '2 days ago',
                content: 'This article completely changed my skincare routine! The tips about patch testing saved me from a bad reaction.',
              },
              {
                name: 'Emily R.',
                avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
                date: '5 days ago',
                content: 'Love the detailed breakdown of ingredients. Would love to see more articles about haircare routines too!',
              },
              {
                name: 'Jessica L.',
                avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
                date: '1 week ago',
                content: 'The Beauty Quiz recommended the perfect products for my sensitive skin. Highly recommend trying it!',
              },
            ].map((comment, i) => (
              <div key={i} className="flex gap-4 pb-6 border-b border-luxury-black/5 last:border-0">
                <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={comment.avatar}
                    alt={comment.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium">{comment.name}</span>
                    <span className="text-sm text-luxury-gray">{comment.date}</span>
                  </div>
                  <p className="text-luxury-gray dark:text-white/70">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Form */}
          <div className="flex gap-4">
            <div className="relative w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80"
                alt="You"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1">
              <textarea
                rows={3}
                placeholder="Share your thoughts..."
                className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent resize-none"
              />
              <div className="flex justify-end mt-2">
                <button className="px-6 py-2 bg-luxury-black text-white rounded-full text-sm font-medium hover:bg-luxury-dark transition-colors">
                  Post Comment
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Related Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h2 className="font-serif text-2xl font-bold mb-6">More Articles</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {relatedPosts.map((relatedPost, i) => (
              <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                <motion.article
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                    <Image
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-xs text-rose-500 font-medium">{relatedPost.category}</span>
                  <h3 className="font-medium mt-1 group-hover:text-rose-500 transition-colors line-clamp-2">
                    {relatedPost.title}
                  </h3>
                </motion.article>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
