'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'
import { useState } from 'react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-rose-500 text-sm font-medium uppercase tracking-wider">Get in Touch</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mt-2 mb-4">
            Contact Us
          </h1>
          <p className="text-luxury-gray dark:text-white/60 max-w-2xl mx-auto">
            Have a question? We would love to hear from you. Send us a message and we will respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {[
              { icon: Mail, title: 'Email', info: 'hello@luxbeauty.com', desc: 'We reply within 24 hours' },
              { icon: Phone, title: 'Phone', info: '+1 (555) 123-4567', desc: 'Mon-Fri, 9am-6pm EST' },
              { icon: MapPin, title: 'Address', info: '123 Beauty Lane, New York, NY 10001', desc: 'Visit our flagship store' },
              { icon: Clock, title: 'Hours', info: 'Mon - Sat: 9am - 8pm', desc: 'Sunday: 10am - 6pm' },
            ].map((item) => (
              <div key={item.title} className="bg-white dark:bg-luxury-dark rounded-2xl p-6 flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0">
                  <item.icon size={22} className="text-rose-500" />
                </div>
                <div>
                  <h3 className="font-medium mb-1">{item.title}</h3>
                  <p className="text-luxury-black dark:text-white">{item.info}</p>
                  <p className="text-sm text-luxury-gray">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {isSubmitted ? (
              <motion.div
                className="bg-white dark:bg-luxury-dark rounded-2xl p-12 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <Send size={28} className="text-green-600" />
                </div>
                <h2 className="font-serif text-2xl font-bold mb-2">Message Sent!</h2>
                <p className="text-luxury-gray">Thank you for reaching out. We will get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white dark:bg-luxury-dark rounded-2xl p-8">
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors bg-transparent"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors bg-transparent"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors bg-transparent"
                    placeholder="How can we help?"
                  />
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 transition-colors bg-transparent resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                <Button type="submit" size="lg" isLoading={isSubmitting} fullWidth>
                  <Send size={18} className="mr-2" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
