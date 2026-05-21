export interface Product {
  id: string
  name: string
  brand: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  images: string[]
  category: string
  subcategory: string
  skinType?: string[]
  hairType?: string[]
  concerns?: string[]
  description: string
  ingredients: string[]
  benefits: string[]
  usage: string
  warnings: string
  stock: number
  isNew?: boolean
  isBestseller?: boolean
  isTrending?: boolean
  discount?: number
  tags: string[]
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  content: string
  images?: string[]
  helpful: number
  verified: boolean
  createdAt: string
}

export interface CartItem {
  product: Product
  quantity: number
  variant?: string
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shippingAddress: Address
  paymentMethod: string
  createdAt: string
  trackingNumber?: string
}

export interface Address {
  id: string
  fullName: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  phone: string
  isDefault?: boolean
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  skinType?: string
  hairType?: string
  concerns?: string[]
  allergies?: string[]
  addresses: Address[]
  wishlist: string[]
  points: number
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
  subcategories: string[]
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  image: string
  author: string
  authorAvatar?: string
  category: string
  tags: string[]
  readTime: number
  createdAt: string
}

export interface QuizQuestion {
  id: string
  question: string
  type: 'single' | 'multiple'
  options: { id: string; label: string; value: string; image?: string }[]
  category: 'skin' | 'hair' | 'concerns' | 'allergies' | 'budget'
}

export interface QuizResult {
  skinType: string
  hairType: string
  concerns: string[]
  recommendedProducts: Product[]
  routine: {
    morning: Product[]
    evening: Product[]
  }
}

export interface Coupon {
  id: string
  code: string
  discount: number
  type: 'percentage' | 'fixed'
  minOrder?: number
  maxDiscount?: number
  expiryDate: string
  usageLimit?: number
  usageCount: number
  active: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  link: string
  position: 'hero' | 'promo' | 'category'
  active: boolean
  startDate: string
  endDate: string
}
