'use client'

import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { ChevronRight, Zap, Trophy } from 'lucide-react';

export default function SportsPage() {
  const sportsProducts = [
    {
      id: 33,
      title: "Running Shoes",
      description: "Lightweight performance running shoes with advanced cushioning",
      price: 89.99,
      originalPrice: 119.99,
      image: "/api/placeholder/300/300",
      badge: "Best Seller",
      rating: 4.8,
      category: "Footwear"
    },
    {
      id: 34,
      title: "Yoga Mat Set",
      description: "Premium non-slip yoga mat with carrying strap and blocks",
      price: 34.99,
      originalPrice: 49.99,
      image: "/api/placeholder/300/300",
      badge: "Eco-Friendly",
      rating: 4.6,
      category: "Fitness"
    },
    {
      id: 35,
      title: "Basketball",
      description: "Official size outdoor/indoor basketball with superior grip",
      price: 24.99,
      originalPrice: 34.99,
      image: "/api/placeholder/300/300",
      badge: "Official",
      rating: 4.7,
      category: "Ball Sports"
    },
    {
      id: 36,
      title: "Resistance Band Set",
      description: "5-piece resistance band set with door anchor and workout guide",
      price: 19.99,
      originalPrice: 29.99,
      image: "/api/placeholder/300/300",
      badge: "Complete Set",
      rating: 4.5,
      category: "Strength Training"
    },
    {
      id: 37,
      title: "Soccer Ball",
      description: "FIFA approved size 5 soccer ball with durable construction",
      price: 29.99,
      originalPrice: 39.99,
      image: "/api/placeholder/300/300",
      badge: "FIFA Approved",
      rating: 4.8,
      category: "Ball Sports"
    },
    {
      id: 38,
      title: "Dumbbells Set",
      description: "Adjustable dumbbells set 5-50lbs with compact design",
      price: 149.99,
      originalPrice: 199.99,
      image: "/api/placeholder/300/300",
      badge: "Space Saving",
      rating: 4.7,
      category: "Strength Training"
    },
    {
      id: 39,
      title: "Tennis Racket",
      description: "Professional grade tennis racket with carbon fiber frame",
      price: 79.99,
      originalPrice: 109.99,
      image: "/api/placeholder/300/300",
      badge: "Pro Grade",
      rating: 4.6,
      category: "Racket Sports"
    },
    {
      id: 40,
      title: "Sports Water Bottle",
      description: "Insulated stainless steel water bottle 32oz with time markers",
      price: 16.99,
      originalPrice: 24.99,
      image: "/api/placeholder/300/300",
      badge: "Hydration+",
      rating: 4.4,
      category: "Accessories"
    }
  ];

  const categoryFeatures = [
    {
      title: "Performance Gear",
      description: "Professional-grade equipment designed for peak athletic performance",
      icon: "🏆"
    },
    {
      title: "All Sports",
      description: "From team sports to individual fitness, we have gear for every activity",
      icon: "⚽"
    },
    {
      title: "Durability",
      description: "Built to last equipment that can handle intense training and competition",
      icon: "💪"
    },
    {
      title: "Expert Tested",
      description: "All products tested and recommended by sports professionals",
      icon: "✅"
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-[64px]">
      {/* Breadcrumb */}
      <section className="bg-white py-2">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-800">
            <Link href="/" className="hover:text-orange-600 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <Link href="/categories" className="hover:text-orange-600 transition-colors">
              Categories
            </Link>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-600">Sports</span>
          </nav>
        </div>
      </section>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 text-white py-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-red-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="relative max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-6">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-4">
              <Trophy className="h-4 w-4 mr-2" />
              <span className="text-orange-200 text-sm font-medium">Peak Performance</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight bg-gradient-to-r from-white via-orange-200 to-red-200 bg-clip-text text-transparent">
              Sports & Fitness Collection
            </h1>
            <p className="text-lg md:text-xl mb-6 text-orange-100 max-w-3xl mx-auto leading-relaxed">
              Gear up for success with our premium sports and fitness equipment designed for champions, athletes, and fitness enthusiasts
            </p>
          </div>
        </div>
      </section>

      

    
 {/* Products Section */}
      <section className="py-4 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-1">
                All Sports Products
              </h2>
              <p className="text-gray-800">
                {sportsProducts.length} products available
              </p>
            </div>
            
            {/* Filter/Sort Options */}
            <div className="flex items-center space-x-4">
              <select className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500">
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
            {sportsProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-6">
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors">
              Load More Products
            </button>
          </div>
        </div>
      </section>
      <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-4">
        {/* Category Info */}
       

      

       

        {/* Category Features */}
        <div className="bg-white rounded-xl p-6 shadow-md">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">
            Why Choose Our Sports Collection?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h4 className="text-base font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-800 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Brands Section */}
       
      </div>

    </div>
  );
}