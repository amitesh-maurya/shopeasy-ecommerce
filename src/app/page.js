import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { Download, BookOpen, Shield, Star } from 'lucide-react'

// Mock data for digital products
const featuredProducts = [
  {
    id: 'elec-2',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Premium smartphone with S Pen, 200MP camera, and 6.8-inch Dynamic AMOLED display',
    price: 134999,
    discount: 8,
    images: ['https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&h=300&fit=crop'],
    stock: 30,
    featured: true,
    reviews: [
      { rating: 5 },
      { rating: 5 },
      { rating: 4 }
    ]
  },
  {
    id: 'elec-4',
    name: 'Sony WH-1000XM5 Headphones',
    description: 'Industry-leading noise canceling wireless headphones with 30-hour battery',
    price: 39999,
    discount: 12,
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300&h=300&fit=crop'],
    stock: 45,
    featured: true,
    reviews: [
      { rating: 5 },
      { rating: 5 },
      { rating: 5 }
    ]
  },
  {
    id: 'elec-1',
    name: 'iPhone 15 Pro Max 256GB',
    description: 'Latest iPhone with A17 Pro chip, titanium design, and 48MP camera system',
    price: 119999,
    discount: 5,
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop'],
    stock: 25,
    featured: true,
    reviews: [
      { rating: 5 },
      { rating: 5 },
      { rating: 4 }
    ]
  },
  {
    id: 'elec-3',
    name: 'MacBook Pro 14-inch M3',
    description: 'Powerful laptop with M3 Pro chip and 14-inch Liquid Retina XDR display',
    price: 199999,
    discount: 10,
    images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=300&h=300&fit=crop'],
    stock: 12,
    featured: true,
    reviews: [
      { rating: 5 },
      { rating: 5 },
      { rating: 5 }
    ]
  }
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white pt-[70px]">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-8">
              <span className="text-white text-sm font-medium">✨ Premium Digital Marketplace</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
              Transform Your Future Today
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-indigo-100 max-w-4xl mx-auto leading-relaxed">
              Discover premium e-books, guides, and digital resources designed to accelerate your success in business, technology, and creative endeavors
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/digital-store"
                className="bg-white text-indigo-600 hover:bg-gray-100 px-10 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
              >
                Explore Digital Store
              </Link>
              <Link
                href="/products"
                className="border-2 border-white text-white px-10 py-4 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 inline-block"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

     

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 border border-indigo-200 mb-6">
              <span className="text-indigo-700 text-sm font-medium">⭐ Hand-picked Collection</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Digital Products
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our most popular e-books, guides, and digital resources trusted by thousands
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/products"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg inline-block"
            >
               Browse All Products
            </Link>
          </div>
        </div>
      </section>
 {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose Our Platform
            </h2>
            <p className="text-xl text-gray-600">
              Premium features designed for your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Download className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Instant Download</h3>
              <p className="text-gray-600 leading-relaxed">Get your digital products immediately after purchase with secure access</p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Secure Payment</h3>
              <p className="text-gray-600 leading-relaxed">Your payment information is protected with enterprise-grade encryption</p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <BookOpen className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Premium Content</h3>
              <p className="text-gray-600 leading-relaxed">Professionally crafted, well-researched digital products by experts</p>
            </div>
            
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Star className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-3 text-gray-900">Lifetime Support</h3>
              <p className="text-gray-600 leading-relaxed">Get continuous updates and premium support for all your purchases</p>
            </div>
          </div>
        </div>
      </section>
      {/* Newsletter Section */}
      {/* <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <div className="mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Stay Ahead of the Curve
              </h2>
              <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
                Join thousands of learners and get exclusive access to premium content, early releases, and special discounts
              </p>
            </div>
            <div className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-xl bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105">
                  Subscribe
                </button>
              </div>
              <p className="text-sm text-indigo-200 mt-4">
                No spam, unsubscribe at any time. Privacy guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section> */}

      <Footer />
    </div>
  )
}
