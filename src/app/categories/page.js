'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Grid, List, Filter, ChevronRight, Package, TrendingUp } from 'lucide-react'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCategoriesAndProducts()
  }, [])

  const fetchCategoriesAndProducts = async () => {
    try {
      // Fetch categories
      const categoriesResponse = await fetch('/api/categories')
      if (categoriesResponse.ok) {
        const categoriesData = await categoriesResponse.json()
        setCategories(Array.isArray(categoriesData) ? categoriesData : [])
      }

      // Fetch products
      const productsResponse = await fetch('/api/products')
      if (productsResponse.ok) {
        const productsData = await productsResponse.json()
        // Handle both array format and object with products property
        const productsList = Array.isArray(productsData) ? productsData : (productsData.products || [])
        setProducts(productsList)
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      setCategories([])
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = Array.isArray(products) && selectedCategory === 'all' 
    ? products 
    : Array.isArray(products) ? products.filter(product => product.categoryId === selectedCategory) : []

  const getCategoryProductCount = (categoryId) => {
    return Array.isArray(products) ? products.filter(product => product.categoryId === categoryId).length : 0
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gray-300 h-64 rounded-lg"></div>
              <div className="md:col-span-3">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                  {[...Array(6)].map((_, i) => (
                    <div key={i} className="bg-gray-300 h-64 rounded-lg"></div>
                  ))}
                </div>
              </div>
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
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-lg text-gray-600">
            Discover products organized by category to find exactly what you&apos;re looking for.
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
              <span className="text-gray-900 font-medium">Categories</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Categories</h2>
                <Filter className="h-5 w-5 text-gray-400" />
              </div>
              
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                    selectedCategory === 'all'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span>All Products</span>
                  <span className="text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                    {Array.isArray(products) ? products.length : 0}
                  </span>
                </button>
                
                {Array.isArray(categories) && categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors flex items-center justify-between ${
                      selectedCategory === category.id
                        ? 'bg-indigo-100 text-indigo-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <span>{category.name}</span>
                    <span className="text-sm bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                      {getCategoryProductCount(category.id)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <div className="mb-4 sm:mb-0">
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedCategory === 'all' 
                    ? 'All Products' 
                    : Array.isArray(categories) ? categories.find(c => c.id === selectedCategory)?.name : ''
                  }
                </h2>
                <p className="text-gray-600">
                  {Array.isArray(filteredProducts) ? filteredProducts.length : 0} {Array.isArray(filteredProducts) && filteredProducts.length === 1 ? 'product' : 'products'} found
                </p>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">View:</span>
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${
                    viewMode === 'grid'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Grid className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${
                    viewMode === 'list'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <List className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Products Grid/List */}
            {!Array.isArray(filteredProducts) || filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <Package className="mx-auto h-24 w-24 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-8">
                  {selectedCategory === 'all' 
                    ? 'No products are available at the moment.' 
                    : 'No products found in this category.'}
                </p>
                <Link
                  href="/"
                  className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <div className={`${
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }`}>
                {Array.isArray(filteredProducts) && filteredProducts.map((product) => (
                  <div key={product.id} className={`bg-white rounded-lg shadow hover:shadow-md transition-shadow ${
                    viewMode === 'list' ? 'flex items-center p-4' : 'overflow-hidden'
                  }`}>
                    {viewMode === 'grid' ? (
                      // Grid view
                      <>
                        <div className="relative h-48">
                          <Image
                            src={product.images[0] || '/placeholder-product.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover"
                          />
                          {product.salePrice && (
                            <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                              Sale
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            {product.name}
                          </h3>
                          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              {product.salePrice ? (
                                <>
                                  <span className="text-lg font-bold text-red-600">
                                    ₹{product.salePrice.toFixed(0)}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    ₹{product.price.toFixed(0)}
                                  </span>
                                </>
                              ) : (
                                <span className="text-lg font-bold text-gray-900">
                                  ₹{product.price.toFixed(0)}
                                </span>
                              )}
                            </div>
                            <Link
                              href={`/products/${product.id}`}
                              className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </>
                    ) : (
                      // List view
                      <>
                        <div className="relative w-24 h-24 flex-shrink-0">
                          <Image
                            src={product.images[0] || '/placeholder-product.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover rounded"
                          />
                        </div>
                        <div className="ml-4 flex-grow">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                            {product.name}
                          </h3>
                          <p className="text-gray-600 text-sm mb-2 line-clamp-1">
                            {product.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              {product.salePrice ? (
                                <>
                                  <span className="text-lg font-bold text-red-600">
                                    ₹{product.salePrice.toFixed(0)}
                                  </span>
                                  <span className="text-sm text-gray-500 line-through">
                                    ₹{product.price.toFixed(0)}
                                  </span>
                                </>
                              ) : (
                                <span className="text-lg font-bold text-gray-900">
                                  ₹{product.price.toFixed(0)}
                                </span>
                              )}
                            </div>
                            <Link
                              href={`/products/${product.id}`}
                              className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm hover:bg-indigo-700 transition-colors"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Featured Categories */}
        {selectedCategory === 'all' && Array.isArray(categories) && categories.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Featured Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.slice(0, 4).map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="bg-white rounded-lg shadow p-6 text-center hover:shadow-md transition-shadow group"
                >
                  <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
                    <Package className="h-8 w-8 text-indigo-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-600">
                    {getCategoryProductCount(category.id)} products
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}