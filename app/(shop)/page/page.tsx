import { HeroSection } from '@/components/sections/hero-section'
import { CategoriesSection } from '@/components/sections/categories-section'
import { FeaturedSection } from '@/components/sections/featured-section'
import { QuizCTASection } from '@/components/sections/quiz-cta-section'
import { ReviewsSection } from '@/components/sections/reviews-section'
import { BlogSection } from '@/components/sections/blog-section'
import { PromoSection } from '@/components/sections/promo-section'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <FeaturedSection />
      <QuizCTASection />
      <PromoSection />
      <ReviewsSection />
      <BlogSection />
    </>
  )
}
