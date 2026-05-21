'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Sparkles, Heart, Shield, Leaf, Users, Award } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Made with Love',
    description: 'Every product is crafted with care and passion for your wellbeing.',
  },
  {
    icon: Shield,
    title: 'Science Backed',
    description: 'Our formulations are developed with dermatologists and backed by research.',
  },
  {
    icon: Leaf,
    title: 'Clean Beauty',
    description: 'We prioritize clean, sustainable ingredients that are kind to your skin and the planet.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We listen to our community and continuously improve based on your feedback.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Only the finest ingredients and formulations make it into our collections.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Care',
    description: 'Your beauty routine should be as unique as you are. We make it personal.',
  },
]

const team = [
  {
    name: 'Dr. Elena Martinez',
    role: 'Chief Dermatologist',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&q=80',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of Product',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80',
  },
  {
    name: 'James Wilson',
    role: 'Research Director',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&q=80',
  },
  {
    name: 'Maria Santos',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80',
  },
]

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Our Story</span>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-luxury-black dark:text-white mt-4 mb-6">
            Beauty, Redefined
          </h1>
          <p className="text-luxury-gray dark:text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
            We believe everyone deserves a beauty routine that works. Founded in 2020, LuxBeauty combines cutting-edge science 
            with luxurious formulations to create products that deliver real results. Our mission is simple: help you discover 
            the perfect products for your unique skin and hair.
          </p>
        </motion.div>

        {/* Story Image */}
        <motion.div
          className="relative rounded-3xl overflow-hidden aspect-[21/9] mb-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Image
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=80"
            alt="LuxBeauty Lab"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-center p-8 lg:p-16">
            <div className="max-w-lg">
              <h2 className="font-serif text-3xl font-bold text-white mb-4">
                Science Meets Luxury
              </h2>
              <p className="text-white/80">
                Our state-of-the-art research facility develops formulations that are both effective and indulgent.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-24">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black dark:text-white">
              Our Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                className="bg-white dark:bg-luxury-dark rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center mb-4">
                  <value.icon size={24} className="text-rose-500" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{value.title}</h3>
                <p className="text-luxury-gray dark:text-white/60">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <motion.div
          className="bg-luxury-black rounded-3xl p-8 lg:p-16 mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '50K+', label: 'Happy Customers' },
              { value: '200+', label: 'Products' },
              { value: '15+', label: 'Countries' },
              { value: '4.9', label: 'Average Rating' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-3xl lg:text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-white/60 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Team */}
        <div className="mb-24">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-luxury-black dark:text-white">
              Meet Our Team
            </h2>
            <p className="text-luxury-gray dark:text-white/60 mt-4 max-w-2xl mx-auto">
              Passionate experts dedicated to bringing you the best in beauty.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="relative w-48 h-48 mx-auto rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="font-medium">{member.name}</h3>
                <p className="text-sm text-luxury-gray">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
