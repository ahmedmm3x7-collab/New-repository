'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions, products } from '@/data/products'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product/product-card'
import {
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Check,
  Sun,
  Moon,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import Image from 'next/image'

export default function QuizPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string[]>>({})
  const [isComplete, setIsComplete] = useState(false)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])

  const currentQuestion = quizQuestions[currentStep]
  const totalSteps = quizQuestions.length
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleSelect = (value: string) => {
    if (currentQuestion.type === 'single') {
      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: [value] }))
      setSelectedOptions([value])
    } else {
      setSelectedOptions((prev) => {
        const newSelection = prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value]
        setAnswers((ans) => ({ ...ans, [currentQuestion.id]: newSelection }))
        return newSelection
      })
    }
  }

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep((prev) => prev + 1)
      setSelectedOptions(answers[quizQuestions[currentStep + 1]?.id] || [])
    } else {
      setIsComplete(true)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
      setSelectedOptions(answers[quizQuestions[currentStep - 1]?.id] || [])
    }
  }

  const handleRestart = () => {
    setCurrentStep(0)
    setAnswers({})
    setSelectedOptions([])
    setIsComplete(false)
  }

  // Generate recommendations based on answers
  const getRecommendations = () => {
    const skinType = answers['q1']?.[0]
    const concerns = answers['q2'] || []
    const hairType = answers['q3']?.[0]
    const hairConcerns = answers['q4'] || []
    const budget = answers['q6']?.[0]

    let recommended = [...products]

    // Filter by skin type
    if (skinType) {
      recommended = recommended.filter(
        (p) => !p.skinType || p.skinType.includes(skinType) || p.skinType.includes('all')
      )
    }

    // Filter by concerns
    if (concerns.length > 0) {
      recommended = recommended.filter(
        (p) => !p.concerns || p.concerns.some((c) => concerns.includes(c))
      )
    }

    // Filter by budget
    if (budget) {
      const budgetMap: Record<string, [number, number]> = {
        budget: [0, 30],
        mid: [30, 60],
        premium: [60, 100],
        luxury: [100, Infinity],
      }
      const [min, max] = budgetMap[budget] || [0, Infinity]
      recommended = recommended.filter((p) => p.price >= min && p.price <= max)
    }

    // Sort by relevance (bestsellers first)
    recommended.sort((a, b) => {
      const aRelevance = (a.isBestseller ? 2 : 0) + (a.isTrending ? 1 : 0)
      const bRelevance = (b.isBestseller ? 2 : 0) + (b.isTrending ? 1 : 0)
      return bRelevance - aRelevance
    })

    return recommended.slice(0, 6)
  }

  const getRoutine = () => {
    const recs = getRecommendations()
    return {
      morning: recs.filter((p) =>
        ['cleansers', 'serums', 'moisturizers', 'sunscreen'].includes(p.subcategory)
      ).slice(0, 4),
      evening: recs.filter((p) =>
        ['cleansers', 'serums', 'night-creams', 'essences'].includes(p.subcategory)
      ).slice(0, 4),
    }
  }

  if (isComplete) {
    const recommendations = getRecommendations()
    const routine = getRoutine()
    const skinType = answers['q1']?.[0]
    const hairType = answers['q3']?.[0]

    return (
      <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium mb-6">
              <Check size={16} />
              Quiz Complete
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mb-4">
              Your Personalized Routine
            </h1>
            <p className="text-luxury-gray dark:text-white/60 max-w-2xl mx-auto">
              Based on your answers, we have curated the perfect products for your{' '}
              <span className="text-rose-500 font-medium capitalize">{skinType}</span> skin and{' '}
              <span className="text-rose-500 font-medium capitalize">{hairType}</span> hair.
            </p>
          </motion.div>

          {/* Skin/Hair Profile */}
          <motion.div
            className="bg-white dark:bg-luxury-dark rounded-3xl p-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-serif text-2xl font-bold mb-6">Your Beauty Profile</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-4 bg-cream-50 dark:bg-luxury-black rounded-2xl">
                <p className="text-sm text-luxury-gray mb-1">Skin Type</p>
                <p className="font-medium text-lg capitalize">{skinType || 'Not specified'}</p>
              </div>
              <div className="p-4 bg-cream-50 dark:bg-luxury-black rounded-2xl">
                <p className="text-sm text-luxury-gray mb-1">Hair Type</p>
                <p className="font-medium text-lg capitalize">{hairType || 'Not specified'}</p>
              </div>
              <div className="p-4 bg-cream-50 dark:bg-luxury-black rounded-2xl">
                <p className="text-sm text-luxury-gray mb-1">Main Concerns</p>
                <p className="font-medium text-lg">
                  {answers['q2']?.slice(0, 2).join(', ') || 'None specified'}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Morning Routine */}
          {routine.morning.length > 0 && (
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Sun size={20} className="text-amber-600" />
                </div>
                <h2 className="font-serif text-2xl font-bold">Morning Routine</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {routine.morning.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Evening Routine */}
          {routine.evening.length > 0 && (
            <motion.div
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                  <Moon size={20} className="text-indigo-600" />
                </div>
                <h2 className="font-serif text-2xl font-bold">Evening Routine</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {routine.evening.map((product, i) => (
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

          {/* All Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <h2 className="font-serif text-2xl font-bold mb-6">All Recommended Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Restart Button */}
          <div className="text-center mt-12">
            <Button variant="outline" onClick={handleRestart} className="group">
              <RotateCcw size={18} className="mr-2 group-hover:-rotate-180 transition-transform duration-500" />
              Retake Quiz
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-32 pb-24 bg-cream-50 dark:bg-luxury-dark min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 text-sm font-medium mb-6">
            <Sparkles size={16} />
            Beauty Quiz
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-luxury-black dark:text-white mb-4">
            Find Your Perfect Match
          </h1>
          <p className="text-luxury-gray dark:text-white/60">
            Answer a few questions and we will create a personalized routine just for you.
          </p>
        </motion.div>

        {/* Progress */}
        <div className="mb-12">
          <div className="flex justify-between text-sm text-luxury-gray mb-2">
            <span>Question {currentStep + 1} of {totalSteps}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="h-2 bg-cream-200 dark:bg-luxury-dark rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-rose-400 to-rose-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-luxury-black dark:text-white mb-8">
              {currentQuestion.question}
            </h2>

            <div className="grid gap-3">
              {currentQuestion.options.map((option) => {
                const isSelected = selectedOptions.includes(option.value)
                return (
                  <motion.button
                    key={option.id}
                    onClick={() => handleSelect(option.value)}
                    className={cn(
                      'flex items-center gap-4 p-4 sm:p-6 rounded-2xl border-2 transition-all duration-300 text-left',
                      isSelected
                        ? 'border-rose-500 bg-rose-50 dark:bg-rose-900/20'
                        : 'border-luxury-black/10 dark:border-white/10 hover:border-rose-300 dark:hover:border-rose-700 bg-white dark:bg-luxury-dark'
                    )}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div
                      className={cn(
                        'w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors',
                        isSelected
                          ? 'border-rose-500 bg-rose-500'
                          : 'border-luxury-black/20 dark:border-white/20'
                      )}
                    >
                      {isSelected && <Check size={14} className="text-white" />}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-12">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className={cn(currentStep === 0 && 'invisible')}
          >
            <ChevronLeft size={18} className="mr-2" />
            Back
          </Button>

          <Button
            onClick={handleNext}
            disabled={selectedOptions.length === 0}
            className="group"
          >
            {currentStep === totalSteps - 1 ? 'See Results' : 'Next'}
            <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </div>
  )
}
