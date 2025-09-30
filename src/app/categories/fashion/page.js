'use client'

import Link from 'next/link'

import ProductCard from '@/components/ProductCard'
import { ChevronRight, Sparkles } from 'lucide-react'

// Fashion products - expanded collection
const fashionProducts = [
  // Original 4 products
  {
    id: 'fashion-1',
    name: 'Nike Air Max 270',
    description: 'Comfortable running shoes with Max Air unit and breathable mesh',
    price: 12999,
    discount: 20,
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop'],
    stock: 40,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
  },
  {
    id: 'fashion-2',
    name: 'Levi\'s 501 Original Jeans',
    description: 'Classic straight-fit jeans made from premium denim',
    price: 8999,
    discount: 15,
    images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop'],
    stock: 60,
    category: 'Fashion',
    reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
  },
  {
    id: 'fashion-3',
    name: 'Adidas Ultraboost 22',
    description: 'High-performance running shoes with Boost midsole technology',
    price: 17999,
    discount: 12,
    images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=300&h=300&fit=crop'],
    stock: 35,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
  },
  {
    id: 'fashion-4',
    name: 'Ray-Ban Aviator Sunglasses',
    description: 'Classic aviator sunglasses with polarized lenses',
    price: 14999,
    discount: 8,
    images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop'],
    stock: 25,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
  },
  // Additional products
  {
    id: 'fashion-5',
    name: 'Uniqlo Cashmere Sweater',
    description: 'Premium cashmere blend sweater in multiple colors',
    price: 7999,
    discount: 25,
    images: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=300&fit=crop'],
    stock: 45,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
  },
  {
    id: 'fashion-6',
    name: 'Tommy Hilfiger Polo Shirt',
    description: 'Classic fit polo shirt with signature logo embroidery',
    price: 4999,
    discount: 18,
    images: ['https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=300&fit=crop'],
    stock: 55,
    category: 'Fashion',
    reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
  },
  {
    id: 'fashion-7',
    name: 'Calvin Klein Watch',
    description: 'Minimalist stainless steel watch with leather strap',
    price: 19999,
    discount: 22,
    images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=300&h=300&fit=crop'],
    stock: 20,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
  },
  {
    id: 'fashion-8',
    name: 'North Face Jacket',
    description: 'Waterproof outdoor jacket with thermal insulation',
    price: 24999,
    discount: 30,
    images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=300&h=300&fit=crop'],
    stock: 30,
    category: 'Fashion',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
  }
]

export default function FashionPage() {
  return (
    <div className="min-h-screen bg-white pt-[70px]">
      {/* Breadcrumb */}
      <section className="bg-white py-2">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-800">
            <Link href="/" className="hover:text-indigo-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/categories" className="hover:text-indigo-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">Fashion</span>
          </nav>
        </div>
      </section>

      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-pink-900 via-rose-900 to-purple-900 text-white py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Sparkles className="h-5 w-5 mr-2" />
              <span className="text-pink-200 text-sm font-medium">Trending Styles</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight bg-gradient-to-r from-white via-pink-200 to-purple-200 bg-clip-text text-transparent">
              Fashion Collection
            </h1>
            <p className="text-lg md:text-xl mb-6 text-pink-100 max-w-4xl mx-auto leading-relaxed">
              Express your unique style with our carefully curated selection of premium fashion, accessories, and lifestyle essentials
            </p>
          </div>
        </div>
      </section>

     
      {/* Products Section */}
      <section className="py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                Fashion Products
              </h2>
              <p className="text-gray-800">
                {fashionProducts.length} products available
              </p>
            </div>
            
            {/* Filter/Sort Options */}
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-500">
                <option>Sort by Price</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Best Rated</option>
              </select>
            </div>
          </div>
          
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {fashionProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <button className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
              Load More Products
            </button>
          </div>
        </div>
      </section>

      {/* Category Features */}
      <section className="py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Why Choose Our Fashion
            </h2>
            <p className="text-xl text-gray-800 max-w-2xl mx-auto">
              Premium quality fashion with authentic brands and latest trends
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="h-8 w-8 text-pink-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Trending Styles</h3>
              <p className="text-gray-800">Stay updated with the latest fashion trends and seasonal collections</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Authentic Brands</h3>
              <p className="text-gray-800">Genuine products from trusted fashion brands and designers</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Perfect Fit</h3>
              <p className="text-gray-800">Detailed sizing guides and easy returns for the perfect fit</p>
            </div>
          </div>
        </div>
      </section>

     
    </div>
  )
}