'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Sparkles, Brain, Heart, Shield } from 'lucide-react'
import Image from 'next/image'

const features = [
  { icon: Brain, title: 'AI Analysis', desc: 'Advanced algorithm analyzes your unique profile' },
  { icon: Heart, title: 'Personalized', desc: 'Products matched to your specific needs' },
  { icon: Shield, title: 'Expert Backed', desc: 'Recommendations validated by dermatologists' },
]

export function QuizCTASection() {
  return (
    <section className="py-24 bg-luxury-black text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-rose-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-nude-400 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-rose-300 text-sm font-medium mb-6">
              <Sparkles size={16} />
              Smart Beauty Quiz
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              Find Your Perfect{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 to-nude-300">
                Match
              </span>
            </h2>

            <p className="text-white/60 text-lg mb-8 max-w-lg">
              Answer a few simple questions about your skin and hair, and our AI will create a personalized routine just for you. No guesswork, just results.
            </p>

            <div className="space-y-4 mb-8">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon size={22} className="text-rose-300" />
                  </div>
                  <div>
                    <h4 className="font-medium">{feature.title}</h4>
                    <p className="text-white/50 text-sm">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/quiz">
              <Button size="lg" className="bg-white text-luxury-black hover:bg-rose-100 group">
                Take the Quiz
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
                alt="Beauty Quiz"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
            </div>

            {/* Floating Stats */}
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white dark:bg-luxury-dark rounded-2xl p-6 shadow-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="font-serif text-3xl font-bold text-luxury-black dark:text-white">98%</p>
              <p className="text-sm text-luxury-gray">Satisfaction Rate</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
