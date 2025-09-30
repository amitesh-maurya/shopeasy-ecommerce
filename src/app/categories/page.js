'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Grid, List, Filter, ChevronRight, Package, TrendingUp, 
  Search, SlidersHorizontal, Star, ShoppingCart, Heart,
  Zap, Award, Smartphone, Laptop, Shirt, Home, Gamepad2
} from 'lucide-react'

export default function CategoriesPage() {
  const [categories, setCategories] = useState([])
  const [products, setProducts] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState([0, 10000])
  const [showFilters, setShowFilters] = useState(false)

  // Enhanced categories with icons and descriptions
  const enhancedCategories = [
    {
      id: 'electronics',
      name: 'Electronics',
      description: 'Latest gadgets, smartphones, laptops, and tech accessories',
      icon: Smartphone,
      color: 'blue',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'computers',
      name: 'Computers & Laptops',
      description: 'High-performance computers, laptops, and accessories',
      icon: Laptop,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-600'
    },
   
   
    {
      id: 'gaming',
      name: 'Gaming',
      description: 'Gaming consoles, accessories, and entertainment',
      icon: Gamepad2,
      color: 'red',
      gradient: 'from-red-500 to-orange-600'
    }
  ]

  useEffect(() => {
    fetchCategoriesAndProducts()
    // Check URL params for category filter
    const urlParams = new URLSearchParams(window.location.search)
    const categoryParam = urlParams.get('category')
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [])

  const fetchCategoriesAndProducts = async () => {
    try {
      // Add electronic products directly (fallback)
      const electronicProducts = [
        {
          id: 'elec-1',
          name: 'iPhone 15 Pro Max 256GB',
          description: 'The iPhone 15 Pro Max features a stunning titanium design with the powerful A17 Pro chip.',
          price: 1199.99,
          discount: 5,
          stock: 25,
          images: [
            'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=800&fit=crop'
          ],
          category: { id: 'electronics', name: 'Electronics' },
          categoryId: 'electronics',
          featured: true,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'Amazing camera quality!', user: { name: 'John Doe' } },
            { id: 2, rating: 5, comment: 'Best iPhone ever made.', user: { name: 'Jane Smith' } }
          ]
        },
        {
          id: 'elec-2',
          name: 'Samsung Galaxy S24 Ultra',
          description: 'The Galaxy S24 Ultra redefines premium with its built-in S Pen and 200MP camera.',
          price: 1299.99,
          discount: 8,
          stock: 18,
          images: [
            'https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&h=800&fit=crop'
          ],
          category: { id: 'electronics', name: 'Electronics' },
          categoryId: 'electronics',
          featured: true,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'S Pen is incredibly useful.', user: { name: 'Mike Johnson' } },
            { id: 2, rating: 5, comment: 'Camera quality is outstanding.', user: { name: 'Sarah Wilson' } }
          ]
        },
        {
          id: 'elec-3',
          name: 'MacBook Pro 14-inch M3',
          description: 'The MacBook Pro with M3 chip delivers incredible performance for professionals.',
          price: 1999.99,
          discount: 3,
          stock: 12,
          images: [
            'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=800&fit=crop'
          ],
          category: { id: 'computers', name: 'Computers & Laptops' },
          categoryId: 'computers',
          featured: true,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'Incredible performance!', user: { name: 'Alex Chen' } },
            { id: 2, rating: 5, comment: 'Perfect for video editing.', user: { name: 'Emma Davis' } }
          ]
        },
        {
          id: 'elec-4',
          name: 'Sony WH-1000XM5 Headphones',
          description: 'Industry-leading noise canceling headphones with superior sound quality.',
          price: 399.99,
          discount: 15,
          stock: 35,
          images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&h=800&fit=crop'
          ],
          category: { id: 'electronics', name: 'Electronics' },
          categoryId: 'electronics',
          featured: false,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'Best noise cancellation ever.', user: { name: 'David Kim' } },
            { id: 2, rating: 4, comment: 'Great sound quality.', user: { name: 'Lisa Park' } }
          ]
        },
        {
          id: 'elec-5',
          name: 'PlayStation 5',
          description: 'Experience lightning-fast loading with an ultra-high speed SSD.',
          price: 499.99,
          discount: 0,
          stock: 8,
          images: [
            'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=600&h=800&fit=crop'
          ],
          category: { id: 'gaming', name: 'Gaming' },
          categoryId: 'gaming',
          featured: true,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'Amazing gaming experience!', user: { name: 'Tyler Johnson' } },
            { id: 2, rating: 5, comment: 'Lightning fast loading.', user: { name: 'Maya Rodriguez' } }
          ]
        },
        {
          id: 'elec-6',
          name: 'iPad Pro 12.9-inch',
          description: 'The most advanced iPad Pro ever with M2 chip and Liquid Retina XDR display.',
          price: 1099.99,
          discount: 7,
          stock: 20,
          images: [
            'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=800&fit=crop',
            'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop'
          ],
          category: { id: 'electronics', name: 'Electronics' },
          categoryId: 'electronics',
          featured: true,
          active: true,
          reviews: [
            { id: 1, rating: 5, comment: 'Perfect for digital art.', user: { name: 'Sophie Chen' } },
            { id: 2, rating: 5, comment: 'Display quality is stunning.', user: { name: 'James Wilson' } }
          ]
        }
      ]

      // Set electronic products first to ensure we have data
      setProducts(electronicProducts)

      // Fetch categories
      const categoriesResponse = await fetch('/api/categories')
      if (categoriesResponse.ok) {
        const categoriesData = await categoriesResponse.json()
        setCategories(Array.isArray(categoriesData) ? categoriesData : [])
      }

      // Try to fetch additional products from API
      try {
        const productsResponse = await fetch('/api/products')
        if (productsResponse.ok) {
          const productsData = await productsResponse.json()
          const apiProducts = Array.isArray(productsData) ? productsData : (productsData.products || [])
          
          // Merge API products with electronic products, avoiding duplicates
          const allProducts = [...electronicProducts]
          apiProducts.forEach(apiProduct => {
            if (!allProducts.find(p => p.id === apiProduct.id)) {
              allProducts.push(apiProduct)
            }
          })
          setProducts(allProducts)
        }
      } catch (apiError) {
        console.log('API products fetch failed, using electronic products only:', apiError)
        // Keep the electronic products as fallback
      }
    } catch (error) {
      console.error('Error fetching data:', error)
      setCategories([])
      // Keep electronic products even if categories fail
    } finally {
      setLoading(false)
    }
  }

  // Enhanced filtering with search and price range
  const getFilteredProducts = () => {
    let filtered = Array.isArray(products) ? [...products] : []
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => 
        product.categoryId === selectedCategory || 
        product.category?.id === selectedCategory ||
        (selectedCategory === 'electronics' && product.id?.startsWith('elec-'))
      )
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    // Filter by price range
    filtered = filtered.filter(product => {
      const price = product.discount > 0 
        ? product.price - (product.price * product.discount / 100)
        : product.price
      return price >= priceRange[0] && price <= priceRange[1]
    })
    
    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return (a.price || 0) - (b.price || 0)
        case 'price-high':
          return (b.price || 0) - (a.price || 0)
        case 'rating':
          const aRating = a.reviews?.length > 0 
            ? a.reviews.reduce((acc, r) => acc + r.rating, 0) / a.reviews.length 
            : 0
          const bRating = b.reviews?.length > 0 
            ? b.reviews.reduce((acc, r) => acc + r.rating, 0) / b.reviews.length 
            : 0
          return bRating - aRating
        case 'newest':
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        default:
          return a.name.localeCompare(b.name)
      }
    })
    
    return filtered
  }

  const filteredProducts = getFilteredProducts()

  const getCategoryProductCount = (categoryId) => {
    if (categoryId === 'electronics') {
      return products.filter(p => 
        p.categoryId === 'electronics' || 
        p.category?.id === 'electronics' ||
        p.id?.startsWith('elec-')
      ).length
    }
    return Array.isArray(products) ? products.filter(product => 
      product.categoryId === categoryId || product.category?.id === categoryId
    ).length : 0
  }

  const getCategoryInfo = (categoryId) => {
    return enhancedCategories.find(cat => cat.id === categoryId) || 
           { name: categoryId, icon: Package, color: 'gray', gradient: 'from-gray-500 to-gray-600' }
  }

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId)
    setSearchTerm('')
    // Update URL without page reload
    const url = new URL(window.location)
    if (categoryId === 'all') {
      url.searchParams.delete('category')
    } else {
      url.searchParams.set('category', categoryId)
    }
    window.history.pushState({}, '', url)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[70px]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-300 rounded w-64 mb-4"></div>
            <div className="h-6 bg-gray-300 rounded w-96 mb-8"></div>
            
            {/* Category cards skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-12">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg p-6 h-40"></div>
              ))}
            </div>
            
            {/* Products skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden">
                  <div className="bg-gray-300 h-48"></div>
                  <div className="p-4">
                    <div className="h-4 bg-gray-300 rounded mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded mb-3"></div>
                    <div className="h-6 bg-gray-300 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 pt-[70px]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Discover Amazing Products
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Explore our carefully curated collection of premium products across multiple categories. 
            Find exactly what you&apos;re looking for with our advanced filtering and search capabilities.
          </p>
          
          {/* Breadcrumb */}
          <nav className="flex justify-center mb-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 bg-white rounded-full px-6 py-3 shadow-sm">
              <li>
                <Link href="/" className="text-gray-500 hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <li>
                <span className="text-indigo-600 font-medium">Categories</span>
              </li>
              {selectedCategory !== 'all' && (
                <>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                  <li>
                    <span className="text-gray-900 font-medium">
                      {getCategoryInfo(selectedCategory).name}
                    </span>
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>

        {/* Enhanced Category Cards */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Shop by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {/* All Products Card */}
            <button
              onClick={() => handleCategorySelect('all')}
              className={`group relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 ${
                selectedCategory === 'all'
                  ? 'ring-2 ring-indigo-500 shadow-xl'
                  : 'hover:shadow-xl'
              }`}
            >
              <div className="bg-gradient-to-br from-gray-500 to-gray-700 p-6 text-white h-40 flex flex-col items-center justify-center">
                <Package className="h-12 w-12 mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-lg mb-1">All Products</h3>
                <p className="text-sm opacity-90">{Array.isArray(products) ? products.length : 0} items</p>
              </div>
            </button>

            {/* Enhanced Category Cards */}
            {enhancedCategories.map((category) => {
              const IconComponent = category.icon
              const productCount = getCategoryProductCount(category.id)
              
              return (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`group relative overflow-hidden rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category.id
                      ? 'ring-2 ring-indigo-500 shadow-xl'
                      : 'hover:shadow-xl'
                  }`}
                >
                  <div className={`bg-gradient-to-br ${category.gradient} p-6 text-white h-40 flex flex-col items-center justify-center`}>
                    <IconComponent className="h-12 w-12 mb-3 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                    <p className="text-sm opacity-90">{productCount} products</p>
                  </div>
                  {productCount > 0 && (
                    <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm rounded-full px-2 py-1">
                      <span className="text-xs font-medium">{productCount}</span>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900"
                />
              </div>
            </div>

            {/* Filters and Sort */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filters</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest First</option>
              </select>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <Grid className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-indigo-100 text-indigo-600'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  <List className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value) || 0, priceRange[1]])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <span className="text-gray-500">to</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 10000])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedCategory === 'all' 
                  ? 'All Products' 
                  : getCategoryInfo(selectedCategory).name
                }
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            </div>
          </div>
        </div>

        {/* Products Grid/List */}
        {!Array.isArray(filteredProducts) || filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-md mx-auto">
              <Package className="mx-auto h-24 w-24 text-gray-400 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No products found</h3>
              <p className="text-gray-600 mb-8">
                {selectedCategory === 'all' 
                  ? 'No products are available at the moment.' 
                  : searchTerm 
                    ? `No products found for "${searchTerm}" in this category.`
                    : 'No products found in this category.'}
              </p>
              <Link
                href="/"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        ) : (
          <div className={`${
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'space-y-6'
          }`}>
            {filteredProducts.map((product) => {
              const finalPrice = product.discount > 0 
                ? product.price - (product.price * product.discount / 100)
                : product.price
              
              const averageRating = product.reviews?.length > 0 
                ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length 
                : 0

              return (
                <div key={product.id} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden ${
                  viewMode === 'list' ? 'flex items-center p-6' : ''
                }`}>
                  {viewMode === 'grid' ? (
                    // Enhanced Grid View
                    <>
                      <div className="relative">
                        <div className="aspect-square relative overflow-hidden">
                          <Image
                            src={typeof product.images === 'string' 
                              ? JSON.parse(product.images)[0] || '/placeholder-product.jpg'
                              : product.images?.[0] || '/placeholder-product.jpg'}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                        </div>
                        
                        {/* Badges */}
                        <div className="absolute top-3 left-3 space-y-2">
                          {product.featured && (
                            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg flex items-center">
                              <Award className="h-3 w-3 mr-1" />
                              Featured
                            </span>
                          )}
                          {product.discount > 0 && (
                            <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
                              -{product.discount}%
                            </span>
                          )}
                        </div>

                        {/* Quick Actions */}
                        <div className="absolute top-3 right-3 space-y-2 opacity-0 hover:opacity-100 transition-opacity duration-300">
                          <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors">
                            <Heart className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
                      </div>

                      <div className="p-6">
                        <Link href={`/products/${product.id}`}>
                          <h3 className="font-bold text-lg text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                            {product.name}
                          </h3>
                        </Link>
                        
                        <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                          {product.description}
                        </p>

                        {/* Rating */}
                        {product.reviews?.length > 0 && (
                          <div className="flex items-center mb-3">
                            <div className="flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`h-4 w-4 ${
                                    i < Math.floor(averageRating)
                                      ? 'text-yellow-500 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-600 ml-2">
                              ({product.reviews.length})
                            </span>
                          </div>
                        )}

                        {/* Price and Actions */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <span className="text-xl font-bold text-indigo-600">
                              ₹{finalPrice.toFixed(0)}
                            </span>
                            {product.discount > 0 && (
                              <span className="text-sm text-gray-500 line-through">
                                ₹{product.price.toFixed(0)}
                              </span>
                            )}
                          </div>
                          
                          <Link
                            href={`/products/${product.id}`}
                            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center space-x-1"
                          >
                            <ShoppingCart className="h-4 w-4" />
                            <span>View</span>
                          </Link>
                        </div>

                        {/* Stock Status */}
                        {product.stock <= 5 && product.stock > 0 && (
                          <p className="text-orange-600 text-xs mt-3 bg-orange-100 px-3 py-1 rounded-full text-center">
                            Only {product.stock} left!
                          </p>
                        )}
                      </div>
                    </>
                  ) : (
                    // Enhanced List View
                    <>
                      <div className="relative w-32 h-32 flex-shrink-0">
                        <Image
                          src={typeof product.images === 'string' 
                            ? JSON.parse(product.images)[0] || '/placeholder-product.jpg'
                            : product.images?.[0] || '/placeholder-product.jpg'}
                          alt={product.name}
                          fill
                          className="object-cover rounded-lg"
                        />
                        {product.discount > 0 && (
                          <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                            -{product.discount}%
                          </span>
                        )}
                      </div>
                      
                      <div className="ml-6 flex-grow">
                        <div className="flex items-start justify-between">
                          <div className="flex-grow">
                            <Link href={`/products/${product.id}`}>
                              <h3 className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors mb-2">
                                {product.name}
                              </h3>
                            </Link>
                            
                            <p className="text-gray-600 mb-3 line-clamp-2">
                              {product.description}
                            </p>

                            {/* Rating */}
                            {product.reviews?.length > 0 && (
                              <div className="flex items-center mb-3">
                                <div className="flex items-center">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < Math.floor(averageRating)
                                          ? 'text-yellow-500 fill-current'
                                          : 'text-gray-300'
                                      }`}
                                    />
                                  ))}
                                </div>
                                <span className="text-sm text-gray-600 ml-2">
                                  ({product.reviews.length} reviews)
                                </span>
                              </div>
                            )}

                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-2">
                                <span className="text-2xl font-bold text-indigo-600">
                                  ₹{finalPrice.toFixed(0)}
                                </span>
                                {product.discount > 0 && (
                                  <span className="text-lg text-gray-500 line-through">
                                    ₹{product.price.toFixed(0)}
                                  </span>
                                )}
                              </div>
                              
                              {product.featured && (
                                <span className="bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-bold rounded-full flex items-center">
                                  <Award className="h-3 w-3 mr-1" />
                                  Featured
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex flex-col items-end space-y-2 ml-4">
                            <Link
                              href={`/products/${product.id}`}
                              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center space-x-2"
                            >
                              <ShoppingCart className="h-5 w-5" />
                              <span>View Details</span>
                            </Link>
                            
                            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                              <Heart className="h-5 w-5 text-gray-600" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        )}

        {/* Stats Section */}
        {selectedCategory === 'all' && (
          <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Package className="h-8 w-8 mr-2" />
                  <span className="text-3xl font-bold">{Array.isArray(products) ? products.length : 0}</span>
                </div>
                <p className="text-indigo-100">Total Products</p>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-8 w-8 mr-2" />
                  <span className="text-3xl font-bold">{enhancedCategories.length}</span>
                </div>
                <p className="text-indigo-100">Categories</p>
              </div>
              <div>
                <div className="flex items-center justify-center mb-2">
                  <TrendingUp className="h-8 w-8 mr-2" />
                  <span className="text-3xl font-bold">4.8</span>
                </div>
                <p className="text-indigo-100">Average Rating</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}