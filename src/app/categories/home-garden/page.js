'use client'

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { ChevronRight, Home, TreePine } from 'lucide-react';

export default function HomeGardenPage() {
  const homeGardenProducts = [
    {
      id: 25,
      title: "Artificial Fiddle Leaf Tree",
      description: "Large artificial fiddle leaf fig tree, perfect for home decor",
      price: 89.99,
      originalPrice: 129.99,
      image: "/api/placeholder/300/300",
      badge: "New",
      rating: 4.5,
      category: "Home Decor"
    },
    {
      id: 26,
      title: "Garden Tool Set",
      description: "Professional 10-piece garden tool set with ergonomic handles",
      price: 45.99,
      originalPrice: 69.99,
      image: "/api/placeholder/300/300",
      badge: "Best Seller",
      rating: 4.7,
      category: "Garden Tools"
    },
    {
      id: 27,
      title: "Modern Table Lamp",
      description: "Minimalist LED table lamp with touch control and USB charging",
      price: 39.99,
      originalPrice: 59.99,
      image: "/api/placeholder/300/300",
      badge: "Sale",
      rating: 4.6,
      category: "Lighting"
    },
    {
      id: 28,
      title: "Ceramic Planter Set",
      description: "Set of 3 decorative ceramic planters with drainage holes",
      price: 29.99,
      originalPrice: 44.99,
      image: "/api/placeholder/300/300",
      badge: "Bundle",
      rating: 4.4,
      category: "Planters"
    },
    {
      id: 29,
      title: "Outdoor String Lights",
      description: "48ft weatherproof LED string lights for patio and garden",
      price: 24.99,
      originalPrice: 39.99,
      image: "/api/placeholder/300/300",
      badge: "Popular",
      rating: 4.8,
      category: "Outdoor Lighting"
    },
    {
      id: 30,
      title: "Memory Foam Pillow",
      description: "Premium bamboo memory foam pillow with cooling gel",
      price: 34.99,
      originalPrice: 49.99,
      image: "/api/placeholder/300/300",
      badge: "Comfort+",
      rating: 4.5,
      category: "Bedding"
    },
    {
      id: 31,
      title: "Herb Garden Kit",
      description: "Complete indoor herb garden kit with seeds and planters",
      price: 19.99,
      originalPrice: 29.99,
      image: "/api/placeholder/300/300",
      badge: "Eco-Friendly",
      rating: 4.3,
      category: "Garden Kits"
    },
    {
      id: 32,
      title: "Smart Thermostat",
      description: "WiFi-enabled programmable thermostat with app control",
      price: 149.99,
      originalPrice: 199.99,
      image: "/api/placeholder/300/300",
      badge: "Smart",
      rating: 4.7,
      category: "Smart Home"
    }
  ];

  const categoryFeatures = [
    {
      title: "Home Comfort",
      description: "Transform your living space with cozy furnishings and smart home solutions",
      icon: "🏠"
    },
    {
      title: "Garden Care",
      description: "Everything you need for a thriving garden, from tools to plants",
      icon: "🌿"
    },
    {
      title: "Eco-Friendly",
      description: "Sustainable products that are good for you and the environment",
      icon: "♻️"
    },
    {
      title: "Quality Living",
      description: "Premium home and garden products for a better lifestyle",
      icon: "✨"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-[70px]">
       {/* Breadcrumb */}
      <section className="bg-white py-2">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-800">
            <Link href="/" className="hover:text-green-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/categories" className="hover:text-green-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">Home & Garden</span>
          </nav>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 text-white py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-6">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Home className="h-4 w-4 mr-2" />
              <span className="text-green-200 text-sm font-medium">Home & Garden</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight bg-gradient-to-r from-white via-green-200 to-emerald-200 bg-clip-text text-transparent">
              Home & Garden Collection
            </h1>
            <p className="text-lg md:text-xl mb-6 text-green-100 max-w-3xl mx-auto leading-relaxed">
              Create your perfect living space with our premium home and garden collection designed for comfort, beauty, and sustainable living
            </p>
          </div>
        </div>
      </section>

     
      {/* Filters and Sort */}
      {/* <div className="bg-white border-b">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-2">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-green-100 text-green-800 rounded-full hover:bg-green-200 transition-colors">
                All Products
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-white hover:shadow-sm transition-all transition-colors">
                Home Decor
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-white hover:shadow-sm transition-all transition-colors">
                Garden Tools
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-white hover:shadow-sm transition-all transition-colors">
                Smart Home
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-white hover:shadow-sm transition-all transition-colors">
                Outdoor
              </button>
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500">
              <option>Sort by: Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Customer Rating</option>
              <option>Newest First</option>
            </select>
          </div>
        </div>
      </div> */}

      {/* Products Section */}
      <section className="py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">
                Home & Garden Products
              </h2>
              <p className="text-gray-800">
                {homeGardenProducts.length} products available
              </p>
            </div>
            
            {/* Filter/Sort Options */}
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500">
                <option>Sort by Price</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
                <option>Best Rated</option>
              </select>
            </div>
          </div>
          
          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {homeGardenProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Load More Products
            </button>
          </div>
        </div>
      </section>

      {/* Category Features */}
      <section className="py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">
            Why Choose Our Home & Garden Collection?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categoryFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-800">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

       
        </div>
      </section>
    </div>
  );
}