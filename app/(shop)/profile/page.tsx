'use client'

import { motion } from 'framer-motion'
import { currentUser } from '@/data/products'
import { Button } from '@/components/ui/button'
import { Star, MapPin, Heart, ShoppingBag, Award, Edit, Camera } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile')
  const user = currentUser

  const tabs = [
    { id: 'profile', label: 'Profile', icon: Star },
    { id: 'addresses', label: 'Addresses', icon: MapPin },
    { id: 'preferences', label: 'Preferences', icon: Heart },
  ]

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <motion.div
          className="bg-white dark:bg-luxury-dark rounded-3xl p-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full overflow-hidden">
                <Image
                  src={user.avatar || ''}
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center">
                <Camera size={14} className="text-white" />
              </button>
            </div>
            <div className="text-center sm:text-left flex-1">
              <h1 className="font-serif text-2xl font-bold">{user.name}</h1>
              <p className="text-luxury-gray">{user.email}</p>
              <div className="flex items-center gap-4 mt-3 justify-center sm:justify-start">
                <div className="flex items-center gap-1 text-amber-500">
                  <Award size={16} />
                  <span className="text-sm font-medium">{user.points} Points</span>
                </div>
                <span className="text-luxury-gray">|</span>
                <span className="text-sm text-luxury-gray">Member since {new Date(user.createdAt).getFullYear()}</span>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Edit size={16} className="mr-2" />
              Edit Profile
            </Button>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-luxury-black text-white dark:bg-white dark:text-luxury-black'
                  : 'bg-white dark:bg-luxury-dark text-luxury-gray hover:bg-luxury-black hover:text-white'
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'profile' && (
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-8 space-y-6">
              <h2 className="font-serif text-xl font-bold mb-6">Personal Information</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-luxury-gray mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue={user.name}
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-luxury-gray mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={user.email}
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-luxury-gray mb-2">Phone</label>
                  <input
                    type="tel"
                    defaultValue="+1 555-0123"
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm text-luxury-gray mb-2">Date of Birth</label>
                  <input
                    type="date"
                    className="w-full px-4 py-3 rounded-xl border border-luxury-black/10 dark:border-white/10 focus:outline-none focus:border-rose-400 bg-transparent"
                  />
                </div>
              </div>
              <Button>Save Changes</Button>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="space-y-4">
              {user.addresses.map((address) => (
                <div
                  key={address.id}
                  className="bg-white dark:bg-luxury-dark rounded-2xl p-6 flex items-start justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">{address.fullName}</h3>
                      {address.isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-xs">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-luxury-gray">{address.street}</p>
                    <p className="text-sm text-luxury-gray">
                      {address.city}, {address.state} {address.zipCode}
                    </p>
                    <p className="text-sm text-luxury-gray">{address.country}</p>
                    <p className="text-sm text-luxury-gray mt-1">{address.phone}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-luxury-gray hover:text-rose-500 transition-colors">
                      <Edit size={16} />
                    </button>
                  </div>
                </div>
              ))}
              <Button variant="outline" fullWidth>
                + Add New Address
              </Button>
            </div>
          )}

          {activeTab === 'preferences' && (
            <div className="bg-white dark:bg-luxury-dark rounded-2xl p-8 space-y-6">
              <div>
                <h3 className="font-medium mb-3">Skin Type</h3>
                <div className="flex flex-wrap gap-2">
                  {['Dry', 'Oily', 'Combination', 'Sensitive', 'Normal'].map((type) => (
                    <button
                      key={type}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        user.skinType === type.toLowerCase()
                          ? 'bg-rose-500 text-white'
                          : 'bg-cream-100 dark:bg-luxury-black text-luxury-gray hover:bg-rose-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-3">Hair Type</h3>
                <div className="flex flex-wrap gap-2">
                  {['Straight', 'Wavy', 'Curly', 'Coily', 'Fine'].map((type) => (
                    <button
                      key={type}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        user.hairType === type.toLowerCase()
                          ? 'bg-rose-500 text-white'
                          : 'bg-cream-100 dark:bg-luxury-black text-luxury-gray hover:bg-rose-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-3">Allergies & Sensitivities</h3>
                <div className="flex flex-wrap gap-2">
                  {['Fragrance', 'Essential Oils', 'Nuts', 'Sulfates', 'Parabens'].map((allergy) => (
                    <button
                      key={allergy}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        user.allergies?.includes(allergy.toLowerCase())
                          ? 'bg-red-100 text-red-700'
                          : 'bg-cream-100 dark:bg-luxury-black text-luxury-gray hover:bg-red-100'
                      }`}
                    >
                      {allergy}
                    </button>
                  ))}
                </div>
              </div>
              <Button>Save Preferences</Button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
