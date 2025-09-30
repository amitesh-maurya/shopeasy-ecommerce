'use client'

import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { ChevronRight, Zap } from 'lucide-react'

// Electronics products - expanded collection
const electronicsProducts = [
  // Original 4 products
  {
    id: 'elec-5',
    name: 'iPad Air 5th Generation',
    description: 'Powerful tablet with M1 chip and 10.9-inch Liquid Retina display',
    price: 79999,
    discount: 8,
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop'],
    stock: 35,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
  },
  {
    id: 'elec-6',
    name: 'Apple Watch Series 9',
    description: 'Advanced smartwatch with health monitoring and fitness tracking',
    price: 42999,
    discount: 5,
    images: ['https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300&h=300&fit=crop'],
    stock: 50,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
  },
  {
    id: 'elec-7',
    name: 'Nintendo Switch OLED',
    description: 'Portable gaming console with vibrant OLED screen',
    price: 34999,
    discount: 10,
    images: ['https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=300&h=300&fit=crop'],
    stock: 25,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
  },
  {
    id: 'elec-8',
    name: 'Canon EOS R6 Mark II',
    description: 'Professional mirrorless camera with 24.2MP full-frame sensor',
    price: 249999,
    discount: 15,
    images: ['https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=300&fit=crop'],
    stock: 15,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
  },
  // Additional products
  {
    id: 'elec-9',
    name: 'AirPods Pro 2nd Generation',
    description: 'Active noise cancellation with spatial audio technology',
    price: 24999,
    discount: 12,
    images: ['https://images.unsplash.com/photo-1606220588913-b3aee7eb5ac8?w=300&h=300&fit=crop'],
    stock: 40,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
  },
  {
    id: 'elec-10',
    name: 'Samsung 55" QLED 4K TV',
    description: 'Quantum dot technology with HDR10+ and smart TV features',
    price: 89999,
    discount: 20,
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop'],
    stock: 12,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
  },
  {
    id: 'elec-11',
    name: 'Bose QuietComfort Earbuds',
    description: 'World-class noise cancellation in a wireless earbud design',
    price: 27999,
    discount: 18,
    images: ['https://images.unsplash.com/photo-1590658165737-15a047b04b73?w=300&h=300&fit=crop'],
    stock: 30,
    category: 'Electronics',
    reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
  },
  {
    id: 'elec-12',
    name: 'Logitech MX Master 3S',
    description: 'Advanced wireless mouse with precision tracking and customizable buttons',
    price: 8999,
    discount: 15,
    images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=300&fit=crop'],
    stock: 50,
    category: 'Electronics',
    reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
  }
]

export default function ElectronicsPage() {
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
            <span className="text-gray-600">Electronics</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 text-white py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-indigo-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Zap className="h-5 w-5 mr-2" />
              <span className="text-blue-200 text-sm font-medium">Latest Technology</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight bg-gradient-to-r from-white via-blue-200 to-indigo-200 bg-clip-text text-transparent">
              Electronics Collection
            </h1>
            <p className="text-lg md:text-xl mb-6 text-blue-100 max-w-4xl mx-auto leading-relaxed">
              Discover cutting-edge technology and innovative gadgets that power your digital lifestyle with premium quality and unmatched performance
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
                Electronics Products
              </h2>
              <p className="text-gray-800">
                {electronicsProducts.length} products available
              </p>
            </div>
            
            {/* Filter/Sort Options */}
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500">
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
            {electronicsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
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
              Why Choose Our Electronics
            </h2>
            <p className="text-xl text-gray-800 max-w-2xl mx-auto">
              Premium technology with guaranteed quality and service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Latest Technology</h3>
              <p className="text-gray-800">Stay ahead with the newest innovations and cutting-edge features</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Warranty Protection</h3>
              <p className="text-gray-800">Comprehensive warranty coverage on all electronic products</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-xl shadow-lg">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="h-8 w-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM12 18a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V18.75A.75.75 0 0112 18z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Expert Support</h3>
              <p className="text-gray-800">Professional technical support and installation assistance</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}