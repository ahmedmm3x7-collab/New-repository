'use client'

import { motion } from 'framer-motion'
import { reviews } from '@/data/products'
import { StarRating } from '@/components/ui/star-rating'
import { Quote, Verified } from 'lucide-react'
import Image from 'next/image'

export function ReviewsSection() {
  return (
    <section className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Testimonials</span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mt-2">
            Loved by Thousands
          </h2>
          <p className="text-luxury-gray dark:text-white/60 mt-4 max-w-2xl mx-auto">
            Real reviews from real customers who have transformed their beauty routine with our products.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              className="bg-cream-50 dark:bg-luxury-dark rounded-2xl p-6 relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Quote size={32} className="text-rose-200 mb-4" />
              <StarRating rating={review.rating} size={16} showValue={false} />
              <h4 className="font-medium text-lg mt-3 mb-2">{review.title}</h4>
              <p className="text-luxury-gray dark:text-white/60 text-sm leading-relaxed mb-6">
                {review.content}
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-luxury-black/5 dark:border-white/5">
                <div className="relative w-10 h-10 rounded-full overflow-hidden">
                  <Image
                    src={review.userAvatar || ''}
                    alt={review.userName}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-medium text-sm flex items-center gap-1">
                    {review.userName}
                    {review.verified && (
                      <Verified size={14} className="text-blue-500" />
                    )}
                  </p>
                  <p className="text-xs text-luxury-gray">Verified Buyer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
