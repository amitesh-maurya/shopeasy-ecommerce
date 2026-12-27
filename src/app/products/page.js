'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { 
  Search, Filter, Grid, List, SlidersHorizontal, Star, Package, 
  TrendingUp, Award, ChevronRight, Zap, Heart
} from 'lucide-react'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState(null)
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        // Comprehensive sample products matching categories page
        const sampleProducts = [
          // Electronics Category
          {
            id: 'elec-1',
            name: 'iPhone 15 Pro Max 256GB',
            description: 'Latest iPhone 15 Pro Max with A17 Pro chip, titanium design, 48MP camera system with 5x telephoto zoom.',
            price: 1199.99,
            discount: 5,
            stock: 25,
            images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop'],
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
            description: 'Premium Android smartphone with S Pen, 200MP camera, AI-enhanced photography, 6.8-inch Dynamic AMOLED display.',
            price: 1299.99,
            discount: 8,
            stock: 18,
            images: ['https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop'],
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
            name: 'Sony WH-1000XM5 Headphones',
            description: 'Industry-leading noise canceling headphones with superior sound quality and 30-hour battery life.',
            price: 399.99,
            discount: 15,
            stock: 35,
            images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop'],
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
            id: 'elec-4',
            name: 'iPad Pro 12.9-inch M2',
            description: 'The most advanced iPad Pro ever with M2 chip and Liquid Retina XDR display. Perfect for professionals.',
            price: 1099.99,
            discount: 7,
            stock: 20,
            images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=800&fit=crop'],
            category: { id: 'electronics', name: 'Electronics' },
            categoryId: 'electronics',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for digital art.', user: { name: 'Sophie Chen' } },
              { id: 2, rating: 5, comment: 'Display quality is stunning.', user: { name: 'James Wilson' } }
            ]
          },
          // Computers Category
          {
            id: 'comp-1',
            name: 'MacBook Pro 14-inch M3',
            description: 'Powerful laptop with M3 Pro chip, 18GB unified memory, 512GB SSD storage, 14-inch Liquid Retina XDR display.',
            price: 1999.99,
            discount: 3,
            stock: 12,
            images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop'],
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
            id: 'comp-2',
            name: 'Dell XPS 13 Plus',
            description: 'Ultra-thin laptop with 13th Gen Intel processors and stunning InfinityEdge display. Perfect for productivity.',
            price: 1299.99,
            discount: 10,
            stock: 15,
            images: ['https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&h=800&fit=crop'],
            category: { id: 'computers', name: 'Computers & Laptops' },
            categoryId: 'computers',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 4, comment: 'Great build quality.', user: { name: 'Robert Taylor' } },
              { id: 2, rating: 5, comment: 'Excellent performance.', user: { name: 'Maria Garcia' } }
            ]
          },
          // Gaming Category
          {
            id: 'game-1',
            name: 'PlayStation 5 Console',
            description: 'Next-generation gaming console with custom SSD for lightning-fast loading, 3D audio technology, DualSense controller.',
            price: 499.99,
            discount: 0,
            stock: 8,
            images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop'],
            category: { id: 'gaming', name: 'Gaming' },
            categoryId: 'gaming',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Amazing gaming experience!', user: { name: 'Pro Gamer' } },
              { id: 2, rating: 5, comment: 'Lightning fast loading.', user: { name: 'Gaming Enthusiast' } }
            ]
          },
          {
            id: 'game-2',
            name: 'Gaming Mechanical Keyboard RGB',
            description: 'Professional gaming mechanical keyboard with RGB backlighting, cherry MX switches, and programmable keys.',
            price: 159.99,
            discount: 20,
            stock: 25,
            images: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&h=800&fit=crop'],
            category: { id: 'gaming', name: 'Gaming' },
            categoryId: 'gaming',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect for competitive gaming.', user: { name: 'Esports Player' } },
              { id: 2, rating: 4, comment: 'Great tactile feedback.', user: { name: 'PC Builder' } }
            ]
          },
          // Fashion Category
          {
            id: 'cloth-1',
            name: 'Designer Denim Jeans',
            description: 'Premium quality denim jeans with modern fit and classic styling. Durable and comfortable for all-day wear.',
            price: 89.99,
            discount: 15,
            stock: 30,
            images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=800&fit=crop'],
            category: { id: 'clothing', name: 'Fashion & Clothing' },
            categoryId: 'clothing',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Perfect fit and style.', user: { name: 'Rachel Green' } },
              { id: 2, rating: 4, comment: 'Good quality denim.', user: { name: 'Mark Thompson' } }
            ]
          },
          {
            id: 'cloth-2',
            name: 'Athletic Running Shoes',
            description: 'High-performance running shoes with advanced cushioning and breathable mesh upper. Perfect for athletes.',
            price: 129.99,
            discount: 12,
            stock: 40,
            images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=800&fit=crop'],
            category: { id: 'clothing', name: 'Fashion & Clothing' },
            categoryId: 'clothing',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Great for long runs.', user: { name: 'Kevin Runner' } },
              { id: 2, rating: 4, comment: 'Comfortable and durable.', user: { name: 'Sarah Fitness' } }
            ]
          },
          // Home Category
          {
            id: 'home-1',
            name: 'Modern Coffee Table',
            description: 'Sleek and modern coffee table with tempered glass top and wooden legs. Perfect centerpiece for your living room.',
            price: 299.99,
            discount: 18,
            stock: 15,
            images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=800&fit=crop'],
            category: { id: 'home', name: 'Home & Garden' },
            categoryId: 'home',
            featured: true,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Beautiful design and quality.', user: { name: 'Interior Designer' } },
              { id: 2, rating: 4, comment: 'Perfect for modern homes.', user: { name: 'Home Owner' } }
            ]
          },
          {
            id: 'home-2',
            name: 'Aromatherapy Essential Oil Diffuser',
            description: 'Ultrasonic essential oil diffuser with color-changing LED lights and multiple timer settings. Creates a relaxing atmosphere.',
            price: 59.99,
            discount: 25,
            stock: 35,
            images: ['https://images.unsplash.com/photo-1583184082049-7a4b0e6195f3?w=600&h=800&fit=crop'],
            category: { id: 'home', name: 'Home & Garden' },
            categoryId: 'home',
            featured: false,
            active: true,
            reviews: [
              { id: 1, rating: 5, comment: 'Very relaxing and quiet.', user: { name: 'Wellness Guru' } },
              { id: 2, rating: 4, comment: 'Great for meditation.', user: { name: 'Zen Master' } }
            ]
          }
        ]

        setProducts(sampleProducts)
      
        // Try to fetch additional products from API
        try {
          const params = new URLSearchParams({
            page: currentPage.toString(),
            limit: '20'
          })

          const response = await fetch(`/api/products?${params}`)
          if (response.ok) {
            const data = await response.json()
            const apiProducts = data.products || []
          
            // Merge API products with sample products, avoiding duplicates
            const allProducts = [...sampleProducts]
            apiProducts.forEach(apiProduct => {
              if (!allProducts.find(p => p.id === apiProduct.id)) {
                allProducts.push(apiProduct)
              }
            })
            setProducts(allProducts)
            setPagination(data.pagination)
          }
        } catch (apiError) {
          console.log('API products fetch failed, using sample products only:', apiError)
        }
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [currentPage])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories')
        if (response.ok) {
          const data = await response.json()
          setCategories(data)
        }
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }
    fetchCategories()
  }, [])

  // Enhanced filtering with search, category, and price range
  const filteredProducts = useMemo(() => {
    let filtered = Array.isArray(products) ? [...products] : []
    
    // Filter by category
    if (selectedCategory) {
      filtered = filtered.filter(product => 
        product.categoryId === selectedCategory || 
        product.category?.id === selectedCategory
      )
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category?.name.toLowerCase().includes(searchTerm.toLowerCase())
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
        case 'discount':
          return (b.discount || 0) - (a.discount || 0)
        case 'newest':
          return new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
        default:
          return a.name.localeCompare(b.name)
      }
    })
    
    return filtered
  }, [products, selectedCategory, searchTerm, priceRange, sortBy])

  const handleSearch = (e) => {
    e.preventDefault()
    // Filtering happens automatically through useEffect
  }

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('')
    setPriceRange([0, 5000])
    setSortBy('name')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-indigo-50 pt-[70px]">


      <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-4">
        {/* Hero Section */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Discover Amazing Products
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-4">
            Browse our extensive collection of premium products. Use our advanced search and filtering options to find exactly what you&apos;re looking for.
          </p>
          
          {/* Breadcrumb */}
          <nav className="flex justify-center mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-sm">
              <li>
                <Link href="/" className="text-gray-500 hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight className="h-4 w-4 text-gray-400" />
              <li>
                <span className="text-indigo-600 font-medium">Products</span>
              </li>
              {selectedCategory && (
                <>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                  <li>
                    <span className="text-gray-900 font-medium">
                      {categories.find(cat => cat.id === selectedCategory)?.name || selectedCategory}
                    </span>
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>

        {/* Enhanced Search and Filters Section */}
        <div className="bg-white rounded-xl shadow-lg p-3 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-3">
            {/* Search Bar */}
            <div className="flex-1 max-w-md">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products, brands, categories..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-500"
                  />
                </div>
              </form>
            </div>

            {/* Category Filter */}
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 bg-white"
              >
                <option value="">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="computers">Computers & Laptops</option>
                <option value="gaming">Gaming</option>
                <option value="clothing">Fashion & Clothing</option>
                <option value="home">Home & Garden</option>
              </select>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center space-x-2 px-4 py-2 border rounded-lg transition-colors ${
                  showFilters ? 'bg-indigo-100 border-indigo-300 text-indigo-700' : 'border-gray-300 hover:bg-gray-50'
                }`}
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
                <option value="discount">Best Deals</option>
                <option value="featured">Featured First</option>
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
            <div className="pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value) || 5000])}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={handleClearFilters}
                    className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    Clear All Filters
                  </button>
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
                {selectedCategory ? 
                  categories.find(cat => cat.id === selectedCategory)?.name || selectedCategory :
                  'All Products'
                }
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
                {searchTerm && ` for "${searchTerm}"`}
              </p>
            </div>
            {(searchTerm || selectedCategory || priceRange[0] > 0 || priceRange[1] < 5000) && (
              <div className="flex flex-wrap gap-2">
                {searchTerm && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    Search: {searchTerm}
                    <button
                      onClick={() => setSearchTerm('')}
                      className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-200 text-indigo-600 hover:bg-indigo-300"
                    >
                      ×
                    </button>
                  </span>
                )}
                {selectedCategory && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Category: {categories.find(cat => cat.id === selectedCategory)?.name || selectedCategory}
                    <button
                      onClick={() => setSelectedCategory('')}
                      className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full bg-purple-200 text-purple-600 hover:bg-purple-300"
                    >
                      ×
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Products Display */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-lg overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-300"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded mb-3"></div>
                  <div className="h-6 bg-gray-300 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className={`${
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
              : 'space-y-6'
          }`}>
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                viewMode={viewMode}
                priority={false}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="bg-white rounded-xl shadow-lg p-12 max-w-md mx-auto">
              <Package className="mx-auto h-24 w-24 text-gray-400 mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">No products found</h3>
              <p className="text-gray-600 mb-8">
                {searchTerm 
                  ? `No products match your search for "${searchTerm}".`
                  : selectedCategory 
                    ? 'No products found in this category.'
                    : 'No products are available at the moment.'}
              </p>
              <button
                onClick={handleClearFilters}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Product Statistics */}
        <div className="mt-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-xl p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Package className="h-8 w-8 mr-2" />
                <span className="text-3xl font-bold">{products.length}</span>
              </div>
              <p className="text-indigo-100">Total Products</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Award className="h-8 w-8 mr-2" />
                <span className="text-3xl font-bold">{products.filter(p => p.featured).length}</span>
              </div>
              <p className="text-indigo-100">Featured Products</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Zap className="h-8 w-8 mr-2" />
                <span className="text-3xl font-bold">{products.filter(p => p.discount > 0).length}</span>
              </div>
              <p className="text-indigo-100">On Sale</p>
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
      </div>


    </div>
  )
}