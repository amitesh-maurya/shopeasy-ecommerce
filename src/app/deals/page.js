'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Percent, Clock, Flame, Gift, Star, ChevronRight, Tag } from 'lucide-react'

export default function DealsPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      if (response.ok) {
        const data = await response.json()
        setProducts(Array.isArray(data) ? data : [])
      } else {
        setProducts([])
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  // Simulate special deals by adding sale prices to some products
  const dealsProducts = Array.isArray(products) ? products.map(product => {
    // Use product ID to deterministically create deals (avoids hydration mismatch)
    const idNum = parseInt(product.id) || 0
    const shouldHaveDeal = idNum % 3 === 0 // Every 3rd product gets a deal
    
    if (shouldHaveDeal) {
      const discountPercent = 15 + (idNum % 25) // 15-40% discount based on ID
      const discountMultiplier = (100 - discountPercent) / 100
      
      return {
        ...product,
        salePrice: Math.round(product.price * discountMultiplier * 100) / 100,
        discount: discountPercent
      }
    }
    return product
  }) : []

  const saleProducts = dealsProducts.filter(product => product.salePrice)
  const featuredDeals = saleProducts.slice(0, 6)
  const flashDeals = saleProducts.slice(6, 10)
  const clearanceItems = saleProducts.slice(10, 16)

  const getTabProducts = () => {
    switch (activeTab) {
      case 'featured':
        return Array.isArray(featuredDeals) ? featuredDeals : []
      case 'flash':
        return Array.isArray(flashDeals) ? flashDeals : []
      case 'clearance':
        return Array.isArray(clearanceItems) ? clearanceItems : []
      default:
        return Array.isArray(saleProducts) ? saleProducts : []
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-300 h-64 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="text-red-600">Special Deals</span> & Offers
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don&apos;t miss out on these amazing deals! Limited time offers with incredible savings.
          </p>
        </div>

        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link href="/" className="text-gray-500 hover:text-gray-700">
                Home
              </Link>
            </li>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <li>
              <span className="text-gray-900 font-medium">Special Deals</span>
            </li>
          </ol>
        </nav>

        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-lg p-8 mb-12 text-center text-white">
          <div className="flex items-center justify-center mb-4">
            <Flame className="h-8 w-8 mr-2" />
            <h2 className="text-2xl font-bold">Hot Deals Alert!</h2>
          </div>
          <p className="text-lg mb-6">Save up to 50% on selected items. Hurry, limited stock available!</p>
          <div className="flex items-center justify-center space-x-4 text-sm">
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              <span>Limited Time</span>
            </div>
            <div className="flex items-center">
              <Percent className="h-4 w-4 mr-1" />
              <span>Up to 50% Off</span>
            </div>
            <div className="flex items-center">
              <Gift className="h-4 w-4 mr-1" />
              <span>Free Shipping</span>
            </div>
          </div>
        </div>

        {/* Deal Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-md transition-shadow">
            <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Flame className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Flash Sales</h3>
            <p className="text-gray-600 mb-4">Limited time offers with huge discounts</p>
            <span className="text-red-600 font-semibold">Up to 40% OFF</span>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-md transition-shadow">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Tag className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Clearance</h3>
            <p className="text-gray-600 mb-4">Last chance to grab these items</p>
            <span className="text-blue-600 font-semibold">Up to 60% OFF</span>
          </div>
          
          <div className="bg-white rounded-lg shadow p-6 text-center hover:shadow-md transition-shadow">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Featured Deals</h3>
            <p className="text-gray-600 mb-4">Hand-picked deals just for you</p>
            <span className="text-green-600 font-semibold">Up to 35% OFF</span>
          </div>
        </div>

        {/* Deal Tabs */}
        <div className="mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'all', label: 'All Deals', count: saleProducts.length },
                { key: 'featured', label: 'Featured', count: featuredDeals.length },
                { key: 'flash', label: 'Flash Sales', count: flashDeals.length },
                { key: 'clearance', label: 'Clearance', count: clearanceItems.length }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap ${
                    activeTab === tab.key
                      ? 'border-indigo-500 text-indigo-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Products Grid */}
        <div className="mb-12">
          {getTabProducts().length === 0 ? (
            <div className="text-center py-16">
              <Tag className="mx-auto h-24 w-24 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No deals available</h3>
              <p className="text-gray-600 mb-8">Check back soon for new deals and offers!</p>
              <Link
                href="/products"
                className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Browse All Products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.isArray(getTabProducts()) && getTabProducts().map((product) => (
                <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden group">
                  <div className="relative">
                    <div className="relative h-48">
                      <Image
                        src={product.images[0] || '/placeholder-product.jpg'}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    {product.discount && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        -{product.discount}%
                      </div>
                    )}
                    <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white text-xs px-2 py-1 rounded">
                      SALE
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg font-bold text-red-600">
                            ₹{product.salePrice?.toFixed(0)}
                          </span>
                          <span className="text-sm text-gray-500 line-through">
                            ₹{product.price.toFixed(0)}
                          </span>
                        </div>
                        <div className="text-xs text-green-600 font-medium">
                          Save ₹{(product.price - (product.salePrice || product.price)).toFixed(0)}
                        </div>
                      </div>
                    </div>
                    
                    <Link
                      href={`/products/${product.id}`}
                      className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors text-center block font-medium"
                    >
                      View Deal
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-indigo-50 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Never Miss a Deal!</h2>
          <p className="text-gray-600 mb-6">
            Subscribe to our newsletter and be the first to know about exclusive deals and offers.
          </p>
          <div className="max-w-md mx-auto flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-500 bg-white"
            />
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-r-md hover:bg-indigo-700 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}