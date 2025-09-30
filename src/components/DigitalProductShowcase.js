'use client'

import { useState } from 'react'
import Image from 'next/image'
import { BookOpen, Download, Star, ShoppingCart, Eye } from 'lucide-react'
import DigitalProductPreview from './DigitalProductPreview'

const digitalProducts = [
  {
    name: 'The Complete Guide to Digital Marketing',
    description: 'A comprehensive 300-page e-book covering modern digital marketing strategies including social media marketing, SEO, content marketing, email campaigns, and analytics. Features real case studies, actionable templates, and industry insights from top marketers.',
    price: 39.99,
    originalPrice: 49.99,
    discount: 20,
    category: 'Business Guides',
    pages: 300,
    format: 'PDF',
    size: '15.2 MB',
    featured: true,
    bestseller: true,
    rating: 4.8,
    downloads: 2547,
    image: '/api/placeholder/400/600',
    features: [
      '300+ pages of actionable content',
      'Real case studies and examples',
      'Ready-to-use templates',
      'Social media strategies',
      'SEO optimization guide',
      'Email marketing campaigns'
    ],
    preview: 'Learn how to build a complete digital marketing strategy from scratch. This guide covers everything from creating buyer personas to measuring ROI across multiple channels.'
  },
  {
    name: 'React & Next.js Development Masterclass',
    description: 'Master modern web development with React 18 and Next.js 15. This comprehensive 350+ page PDF guide includes step-by-step tutorials, complete code examples, advanced patterns, performance optimization, and 5 real-world projects.',
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    category: 'Programming & Tech',
    pages: 380,
    format: 'PDF + Code',
    size: '25.7 MB',
    featured: true,
    bestseller: true,
    rating: 4.9,
    downloads: 1893,
    image: '/api/placeholder/400/600',
    features: [
      '380+ pages of tutorials',
      '5 complete projects',
      'Source code included',
      'TypeScript integration',
      'Performance optimization',
      'Deployment strategies'
    ],
    preview: 'Start building modern web applications with React and Next.js. Learn hooks, state management, server-side rendering, and deploy production-ready applications.'
  },
  {
    name: 'Complete Web Development Bootcamp',
    description: 'Full-stack web development course covering HTML, CSS, JavaScript, React, Node.js, databases, and deployment. 500+ pages with hands-on projects, code examples, and career guidance.',
    price: 69.99,
    originalPrice: 99.99,
    discount: 30,
    category: 'Programming & Tech',
    pages: 520,
    format: 'PDF + Resources',
    size: '45.3 MB',
    featured: true,
    bestseller: false,
    rating: 4.7,
    downloads: 3241,
    image: '/api/placeholder/400/600',
    features: [
      '500+ pages comprehensive guide',
      'Full-stack development',
      '10+ hands-on projects',
      'Career guidance included',
      'Interview preparation',
      'Portfolio building tips'
    ],
    preview: 'Complete journey from beginner to full-stack developer. Build real applications and learn industry best practices for modern web development.'
  },
  {
    name: 'UI/UX Design Principles Handbook',
    description: 'Master user interface and user experience design with this beautifully illustrated 220-page handbook. Covers design principles, color theory, typography, user research, wireframing, and prototyping.',
    price: 34.99,
    originalPrice: 44.99,
    discount: 22,
    category: 'Design & Creative',
    pages: 220,
    format: 'PDF',
    size: '18.9 MB',
    featured: true,
    bestseller: false,
    rating: 4.6,
    downloads: 1567,
    image: '/api/placeholder/400/600',
    features: [
      '220 pages of design wisdom',
      'Visual examples and case studies',
      'Color theory and typography',
      'User research methods',
      'Wireframing techniques',
      'Prototyping best practices'
    ],
    preview: 'Learn the fundamental principles of great design. This handbook covers everything from color theory to user psychology, helping you create beautiful and functional interfaces.'
  },
  {
    name: 'Personal Finance Mastery E-book',
    description: 'Take control of your financial future with this comprehensive 280-page guide covering budgeting, debt elimination, investment strategies, retirement planning, and wealth building.',
    price: 29.99,
    originalPrice: 39.99,
    discount: 25,
    category: 'Business Guides',
    pages: 280,
    format: 'PDF + Spreadsheets',
    size: '12.4 MB',
    featured: true,
    bestseller: true,
    rating: 4.8,
    downloads: 4123,
    image: '/api/placeholder/400/600',
    features: [
      '280 pages of financial wisdom',
      'Budgeting spreadsheets included',
      'Investment strategies',
      'Debt elimination plans',
      'Retirement planning guide',
      'Wealth building tactics'
    ],
    preview: 'Transform your relationship with money. Learn proven strategies for budgeting, investing, and building long-term wealth through practical, actionable advice.'
  },
  {
    name: 'Digital Marketing Templates & Resources',
    description: 'Professional marketing toolkit with 200+ ready-to-use templates including social media graphics, email templates, landing page designs, content calendars, and marketing funnels.',
    price: 44.99,
    originalPrice: 64.99,
    discount: 31,
    category: 'Design & Creative',
    pages: null,
    format: 'ZIP Package',
    size: '120.5 MB',
    featured: true,
    bestseller: true,
    rating: 4.9,
    downloads: 2876,
    image: '/api/placeholder/400/600',
    features: [
      '200+ marketing templates',
      'Social media graphics',
      'Email templates',
      'Landing page designs',
      'Content calendars',
      'Marketing funnel templates'
    ],
    preview: 'Save hundreds of hours with professionally designed marketing templates. Everything you need to create compelling marketing campaigns and grow your business.'
  }
]

export default function DigitalProductShowcase() {
  const [selectedProduct, setSelectedProduct] = useState(digitalProducts[0])
  const [activeTab, setActiveTab] = useState('overview')
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)

  const addToCart = async (product) => {
    try {
      // Simulate adding to cart
      console.log('Adding to cart:', product.name)
      alert(`Added "${product.name}" to cart!`)
    } catch (error) {
      console.error('Error adding to cart:', error)
    }
  }

  const openPreview = (product) => {
    setSelectedProduct(product)
    setIsPreviewOpen(true)
  }

  const handlePurchase = (product) => {
    setIsPreviewOpen(false)
    addToCart(product)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 pt-[70px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-100 border border-indigo-200 mb-6">
            <span className="text-indigo-700 text-sm font-medium">✨ Premium Digital Collection</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Your Future
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover our curated collection of premium digital products designed to accelerate your success in business, technology, and creative endeavors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product List */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-indigo-600" />
              Digital Library
            </h2>
            <div className="space-y-4">
              {digitalProducts.map((product, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedProduct(product)}
                  className={`p-5 rounded-xl bg-white border cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg ${
                    selectedProduct.name === product.name
                      ? 'border-indigo-500 bg-indigo-50 shadow-md'
                      : 'border-gray-200 hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="relative">
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={64}
                        height={80}
                        className="w-16 h-20 object-cover rounded-lg shadow-md"
                      />
                      {product.bestseller && (
                        <div className="absolute -top-2 -right-2 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 truncate mb-1">{product.name}</h3>
                      <p className="text-sm text-gray-600 mb-3">{product.category}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <span className="text-xl font-bold text-indigo-600">
                            ₹{product.price}
                          </span>
                          {product.discount > 0 && (
                            <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                          )}
                        </div>
                        {product.bestseller && (
                          <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xs px-3 py-1 rounded-full font-medium shadow-sm">
                            Bestseller
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Product Image and Info */}
                  <div>
                    <div className="relative group">
                      <Image
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        width={400}
                        height={320}
                        className="w-full h-80 object-cover rounded-xl mb-6 shadow-lg transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <span className="text-gray-600">Format:</span>
                        <span className="font-semibold ml-2 text-gray-900">{selectedProduct.format}</span>
                      </div>
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <span className="text-gray-600">Size:</span>
                        <span className="font-semibold ml-2 text-gray-900">{selectedProduct.size}</span>
                      </div>
                      {selectedProduct.pages && (
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                          <span className="text-gray-600">Pages:</span>
                          <span className="font-semibold ml-2 text-gray-900">{selectedProduct.pages}</span>
                        </div>
                      )}
                      <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                        <span className="text-gray-600">Downloads:</span>
                        <span className="font-semibold ml-2 text-gray-900">{selectedProduct.downloads.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-indigo-100 text-indigo-700 text-sm px-4 py-2 rounded-full border border-indigo-200">
                        {selectedProduct.category}
                      </span>
                      {selectedProduct.featured && (
                        <span className="bg-emerald-100 text-emerald-700 text-sm px-4 py-2 rounded-full border border-emerald-200">
                          ⭐ Featured
                        </span>
                      )}
                    </div>

                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                      {selectedProduct.name}
                    </h1>

                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 transition-colors ${
                              i < Math.floor(selectedProduct.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-gray-600 ml-3">
                          {selectedProduct.rating} ({selectedProduct.downloads} downloads)
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 mb-8">
                      <span className="text-4xl font-bold text-indigo-600">
                        ₹{selectedProduct.price}
                      </span>
                      {selectedProduct.discount > 0 && (
                        <>
                          <span className="text-xl text-gray-500 line-through">₹{selectedProduct.originalPrice}</span>
                          <span className="bg-red-100 text-red-700 text-sm px-3 py-1 rounded-full font-medium border border-red-200">
                            {selectedProduct.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      onClick={() => addToCart(selectedProduct)}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-3 mb-4"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      Add to Cart - Instant Download
                    </button>

                    <button
                      onClick={() => openPreview(selectedProduct)}
                      className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-all duration-300 border border-gray-300 flex items-center justify-center gap-2 mb-6"
                    >
                      <Eye className="h-4 w-4" />
                      Preview Content
                    </button>

                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-8">
                      <div className="flex items-center gap-2">
                        <Download className="h-4 w-4" />
                        Instant Download
                      </div>
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4" />
                        Lifetime Access
                      </div>
                    </div>

                    {/* Tabs */}
                    <div className="border-b border-gray-200 mb-6">
                      <nav className="-mb-px flex space-x-8">
                        {['overview', 'features', 'preview'].map((tab) => (
                          <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                              activeTab === tab
                                ? 'border-indigo-500 text-indigo-600'
                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                            }`}
                          >
                            {tab.charAt(0).toUpperCase() + tab.slice(1)}
                          </button>
                        ))}
                      </nav>
                    </div>

                    {/* Tab Content */}
                    <div className="space-y-4">
                      {activeTab === 'overview' && (
                        <p className="text-gray-700 leading-relaxed">{selectedProduct.description}</p>
                      )}
                      
                      {activeTab === 'features' && (
                        <ul className="space-y-3">
                          {selectedProduct.features.map((feature, index) => (
                            <li key={index} className="flex items-center gap-3">
                              <div className="w-2 h-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"></div>
                              <span className="text-gray-700">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      
                      {activeTab === 'preview' && (
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                            <Eye className="h-4 w-4 text-indigo-600" />
                            Preview
                          </h4>
                          <p className="text-gray-700 italic leading-relaxed">{selectedProduct.preview}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      <DigitalProductPreview
        product={selectedProduct}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onPurchase={handlePurchase}
      />
    </div>
  )
}