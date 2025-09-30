'use client'

import { useState, useEffect, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ProductCard from '@/components/ProductCard'
import { Search, Filter } from 'lucide-react'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '12',
        ...(searchTerm && { search: searchTerm }),
        ...(selectedCategory && { category: selectedCategory })
      })

      const response = await fetch(`/api/products?${params}`)
      const data = await response.json()
      
      // Add electronic products for demo
      const electronicProducts = [
        {
          id: 'elec-1',
          name: 'iPhone 15 Pro Max 256GB',
          description: 'Latest iPhone 15 Pro Max with A17 Pro chip, titanium design, 48MP camera system with 5x telephoto zoom, USB-C, and all-day battery life.',
          price: 1199.99,
          discount: 5,
          stock: 25,
          images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: true,
          active: true
        },
        {
          id: 'elec-2',
          name: 'Samsung Galaxy S24 Ultra',
          description: 'Premium Android smartphone with S Pen, 200MP camera, AI-enhanced photography, 6.8-inch Dynamic AMOLED display.',
          price: 1299.99,
          discount: 8,
          stock: 18,
          images: ['https://images.unsplash.com/photo-1610792516775-7004d8b62509?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: true,
          active: true
        },
        {
          id: 'elec-3',
          name: 'MacBook Pro 14-inch M3',
          description: 'Powerful laptop with M3 Pro chip, 18GB unified memory, 512GB SSD storage, 14-inch Liquid Retina XDR display.',
          price: 1999.99,
          discount: 10,
          stock: 12,
          images: ['https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: true,
          active: true
        },
        {
          id: 'elec-4',
          name: 'Sony WH-1000XM5 Headphones',
          description: 'Industry-leading noise canceling headphones with 30-hour battery life, crystal clear hands-free calling.',
          price: 399.99,
          discount: 20,
          stock: 35,
          images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: true,
          active: true
        },
        {
          id: 'elec-5',
          name: 'PlayStation 5 Console',
          description: 'Next-generation gaming console with custom SSD for lightning-fast loading, 3D audio technology, DualSense controller.',
          price: 499.99,
          discount: 0,
          stock: 8,
          images: ['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: true,
          active: true
        },
        {
          id: 'elec-6',
          name: 'iPad Air M2 256GB',
          description: 'Powerful and versatile tablet with M2 chip, 11-inch Liquid Retina display, Apple Pencil support.',
          price: 749.99,
          discount: 7,
          stock: 22,
          images: ['https://images.unsplash.com/photo-1561154464-82e9adf32764?w=600&h=800&fit=crop'],
          category: { name: 'Electronics' },
          featured: false,
          active: true
        }
      ]
      
      const allProducts = [...(data.products || []), ...electronicProducts]
      setProducts(allProducts)
      setPagination(data.pagination)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }, [searchTerm, selectedCategory, currentPage])

  const fetchCategories = useCallback(async () => {
    try {
      const response = await fetch('/api/categories')
      if (response.ok) {
        const data = await response.json()
        setCategories(data)
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }, [])

  useEffect(() => {
    fetchCategories()
  }, [fetchCategories])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleSearch = (e) => {
    e.preventDefault()
    setCurrentPage(1)
    fetchProducts()
  }

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-[70px]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">All Products</h1>
          
          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-600 bg-white shadow-sm"
                />
                <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-600" />
              </div>
            </form>

            {/* Category Filter */}
            <div className="lg:w-64">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 bg-white shadow-sm"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name} ({category._count.products})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden animate-pulse">
                <div className="aspect-square bg-gray-300"></div>
                <div className="p-4">
                  <div className="h-4 bg-gray-300 rounded mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded mb-2"></div>
                  <div className="h-6 bg-gray-300 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products.length > 0 ? (
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700 font-medium"
                  >
                    Previous
                  </button>
                  
                  {[...Array(pagination.pages)].map((_, i) => (
                    <button
                      key={i + 1}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-4 py-2 border rounded-md font-medium ${
                        currentPage === i + 1
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'border-gray-300 hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  
                  <button
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={currentPage === pagination.pages}
                    className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 text-gray-700 font-medium"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg font-medium">No products found.</p>
            <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}