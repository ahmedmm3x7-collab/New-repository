import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-50 dark:bg-luxury-dark">
      <div className="text-center">
        <h1 className="font-serif text-8xl font-bold text-luxury-black dark:text-white mb-4">404</h1>
        <h2 className="font-serif text-2xl font-bold mb-4">Page Not Found</h2>
        <p className="text-luxury-gray mb-8">The page you are looking for does not exist.</p>
        <Link href="/">
          <Button>
            <ArrowLeft size={18} className="mr-2" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  )
}
