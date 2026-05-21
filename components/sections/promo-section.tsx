'use client'

import { motion } from 'framer-motion'
import { banners } from '@/data/products'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function PromoSection() {
  const promoBanners = banners.filter((b) => b.position === 'promo')

  return (
    <section className="py-24 bg-white dark:bg-luxury-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-6">
          {promoBanners.map((banner, i) => (
            <motion.div
              key={banner.id}
              className="group relative rounded-3xl overflow-hidden aspect-[16/9] cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-center p-8 lg:p-12">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                >
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                    {banner.title}
                  </h3>
                  <p className="text-white/80 mb-6 max-w-sm">{banner.subtitle}</p>
                  <Link
                    href={banner.link}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-luxury-black font-medium hover:bg-rose-100 transition-colors group/btn"
                  >
                    Shop Now
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
