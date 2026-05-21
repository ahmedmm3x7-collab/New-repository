'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  maxRating?: number
  size?: number
  showValue?: boolean
  reviewCount?: number
  className?: string
}

export function StarRating({ rating, maxRating = 5, size = 16, showValue = true, reviewCount, className }: StarRatingProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex items-center">
        {Array.from({ length: maxRating }).map((_, i) => {
          const filled = i < Math.floor(rating)
          const partial = !filled && i < rating
          return (
            <Star
              key={i}
              size={size}
              className={cn(
                'transition-colors',
                filled ? 'text-amber-400 fill-amber-400' : partial ? 'text-amber-400 fill-amber-400/50' : 'text-gray-300'
              )}
            />
          )
        })}
      </div>
      {showValue && (
        <span className="text-sm font-medium text-luxury-gray ml-1">
          {rating.toFixed(1)}
        </span>
      )}
      {reviewCount !== undefined && (
        <span className="text-sm text-luxury-gray">
          ({reviewCount.toLocaleString()})
        </span>
      )}
    </div>
  )
}
