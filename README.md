# LuxBeauty - Premium Beauty E-Commerce Platform

A modern, luxurious e-commerce platform for skincare, haircare, and body care products built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## Features

### Customer Features
- **AI-Powered Beauty Quiz** - Personalized product recommendations based on skin type, hair type, and concerns
- **Advanced Product Search & Filters** - Filter by category, brand, price, skin type, hair type, rating
- **Product Detail Pages** - HD images with zoom, ingredients, usage instructions, reviews
- **Shopping Cart** - Add, remove, update quantities with coupon support
- **Wishlist** - Save favorite products for later
- **User Profile** - Manage addresses, preferences, skin/hair profile
- **Order Tracking** - View order history and track shipments
- **Dark Mode** - Full dark mode support
- **Responsive Design** - Optimized for mobile, tablet, and desktop

### Admin Features
- **Dashboard** - Sales analytics, revenue charts, key metrics
- **Product Management** - Add, edit, delete products
- **Order Management** - View and manage all orders
- **Customer Management** - View customer profiles

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Icons**: Lucide React

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd luxbeauty
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production
```bash
npm run build
npm start
```

## Project Structure

```
luxbeauty/
├── app/                    # Next.js App Router
│   ├── (shop)/            # Shop routes group
│   │   ├── page/          # Home page
│   │   ├── shop/          # Product listing
│   │   ├── product/[id]/  # Product detail
│   │   ├── categories/    # Categories page
│   │   ├── quiz/          # Beauty quiz
│   │   ├── blog/          # Blog
│   │   ├── about/         # About us
│   │   ├── contact/       # Contact
│   │   ├── cart/          # Shopping cart
│   │   ├── checkout/      # Checkout
│   │   ├── wishlist/      # Wishlist
│   │   ├── orders/        # Order history
│   │   └── profile/       # User profile
│   ├── admin/             # Admin dashboard
│   └── api/               # API routes
├── components/
│   ├── ui/                # UI components
│   ├── layout/            # Layout components
│   ├── sections/          # Page sections
│   └── product/           # Product components
├── data/                  # Mock data
├── hooks/                 # Custom hooks & stores
├── lib/                   # Utilities
└── types/                 # TypeScript types
```

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, categories, featured products, quiz CTA, reviews, blog |
| Shop | `/shop` | Product grid with filters and search |
| Product | `/product/[id]` | Product details, reviews, related products |
| Categories | `/categories` | Browse by category |
| Quiz | `/quiz` | AI beauty quiz with personalized recommendations |
| Blog | `/blog` | Beauty articles and tips |
| About | `/about` | Company story and team |
| Contact | `/contact` | Contact form and info |
| Cart | `/cart` | Shopping cart with coupon support |
| Checkout | `/checkout` | Multi-step checkout process |
| Wishlist | `/wishlist` | Saved products |
| Orders | `/orders` | Order history |
| Profile | `/profile` | User profile and preferences |
| Admin | `/admin/dashboard` | Admin dashboard |

## Design System

### Colors
- **Primary**: Black (`#1A1A1A`)
- **Accent**: Rose (`#FF5C85`)
- **Background**: Cream (`#FFFBF7`)
- **Secondary**: Nude (`#D4B896`)

### Typography
- **Display**: Cormorant Garamond
- **Headings**: Playfair Display
- **Body**: Inter

## License

MIT License
