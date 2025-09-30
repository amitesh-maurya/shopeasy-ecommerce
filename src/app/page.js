import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { Download, BookOpen, Shield, Star } from 'lucide-react'

// Featured products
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
    category: 'Electronics',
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
    category: 'Electronics',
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
    category: 'Electronics',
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
    category: 'Electronics',
    reviews: [
      { rating: 5 },
      { rating: 5 },
      { rating: 5 }
    ]
  }
]

// Product categories with 4 products each
const productCategories = {
  Electronics: [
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
    }
  ],
  Fashion: [
    {
      id: 'fashion-1',
      name: 'Nike Air Max 270',
      description: 'Comfortable running shoes with Max Air unit and breathable mesh',
      price: 12999,
      discount: 20,
      images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop'],
      stock: 40,
      category: 'Fashion',
      reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
    },
    {
      id: 'fashion-2',
      name: 'Levi\'s 501 Original Jeans',
      description: 'Classic straight-fit jeans made from premium denim',
      price: 8999,
      discount: 15,
      images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop'],
      stock: 60,
      category: 'Fashion',
      reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
    },
    {
      id: 'fashion-3',
      name: 'Adidas Ultraboost 22',
      description: 'High-performance running shoes with Boost midsole technology',
      price: 17999,
      discount: 12,
      images: ['https://images.unsplash.com/photo-1584735175315-9d5df23860e6?w=300&h=300&fit=crop'],
      stock: 35,
      category: 'Fashion',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
    },
    {
      id: 'fashion-4',
      name: 'Ray-Ban Aviator Sunglasses',
      description: 'Classic aviator sunglasses with polarized lenses',
      price: 14999,
      discount: 8,
      images: ['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=300&h=300&fit=crop'],
      stock: 25,
      category: 'Fashion',
      reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
    }
  ],
  'Home & Garden': [
    {
      id: 'home-1',
      name: 'Dyson V15 Detect Vacuum',
      description: 'Powerful cordless vacuum with laser dust detection',
      price: 54999,
      discount: 18,
      images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop'],
      stock: 20,
      category: 'Home & Garden',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
    },
    {
      id: 'home-2',
      name: 'Instant Pot Duo 7-in-1',
      description: 'Multi-functional pressure cooker, slow cooker, and more',
      price: 8999,
      discount: 25,
      images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop'],
      stock: 45,
      category: 'Home & Garden',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
    },
    {
      id: 'home-3',
      name: 'Philips Hue Smart Bulb Set',
      description: 'Color-changing smart LED bulbs with app control',
      price: 12999,
      discount: 15,
      images: ['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop'],
      stock: 30,
      category: 'Home & Garden',
      reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
    },
    {
      id: 'home-4',
      name: 'KitchenAid Stand Mixer',
      description: 'Professional 5-quart stand mixer for baking enthusiasts',
      price: 32999,
      discount: 20,
      images: ['https://images.unsplash.com/photo-1586195271171-46bb46cce5f6?w=300&h=300&fit=crop'],
      stock: 15,
      category: 'Home & Garden',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
    }
  ],
  Sports: [
    {
      id: 'sports-1',
      name: 'Peloton Bike+',
      description: 'Premium exercise bike with rotating HD touchscreen',
      price: 249999,
      discount: 10,
      images: ['https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=300&fit=crop'],
      stock: 8,
      category: 'Sports',
      reviews: [{ rating: 5 }, { rating: 4 }, { rating: 5 }]
    },
    {
      id: 'sports-2',
      name: 'Wilson Pro Staff Tennis Racket',
      description: 'Professional tennis racket used by top players',
      price: 24999,
      discount: 12,
      images: ['https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=300&h=300&fit=crop'],
      stock: 20,
      category: 'Sports',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 4 }]
    },
    {
      id: 'sports-3',
      name: 'YETI Rambler Water Bottle',
      description: 'Insulated stainless steel water bottle, keeps drinks cold/hot',
      price: 3999,
      discount: 15,
      images: ['https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop'],
      stock: 50,
      category: 'Sports',
      reviews: [{ rating: 5 }, { rating: 5 }, { rating: 5 }]
    },
    {
      id: 'sports-4',
      name: 'Under Armour Gym Bag',
      description: 'Spacious duffel bag perfect for gym and travel',
      price: 6999,
      discount: 20,
      images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop'],
      stock: 35,
      category: 'Sports',
      reviews: [{ rating: 4 }, { rating: 5 }, { rating: 4 }]
    }
  ]
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white pt-[70px]">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-6">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center">
            <div className="inline-flex items-center px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-4">
              <span className="text-white text-sm font-medium">✨ Premium E-commerce Platform</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              Shop Smart, Live Better
            </h1>
            <p className="text-lg md:text-xl mb-6 text-indigo-100 max-w-4xl mx-auto leading-relaxed">
              Discover premium electronics, gadgets, and lifestyle products with fast delivery and exceptional quality
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Link
                href="/products"
                className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg inline-block"
              >
                Shop Now
              </Link>
              <Link
                href="/products"
                className="border-2 border-white text-white px-8 py-3 rounded-xl font-semibold hover:bg-white hover:text-indigo-600 transition-all duration-300 inline-block"
              >
                Browse All Products
              </Link>
            </div>
          </div>
        </div>
      </section>

     

      {/* Featured Products */}
      <section className="py-6 bg-white">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-2 rounded-full bg-indigo-100 border border-indigo-200 mb-4">
              <span className="text-indigo-700 text-sm font-medium">⭐ Hand-picked Collection</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto">
              Discover our most popular electronics and gadgets trusted by thousands
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link
              href="/products"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg inline-block"
            >
               Browse All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Product Categories Section */}
      <section className="py-6 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-3 py-2 rounded-full bg-purple-100 border border-purple-200 mb-4">
              <span className="text-purple-700 text-sm font-medium">🛍️ Shop by Category</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Explore Our Categories
            </h2>
            <p className="text-lg text-gray-800 max-w-3xl mx-auto">
              Find exactly what you&apos;re looking for in our carefully curated product categories
            </p>
          </div>

          {/* Electronics Category */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Electronics</h3>
              <Link
                href="/categories/electronics"
                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
              >
                View All Electronics →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {productCategories.Electronics.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Fashion Category */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Fashion</h3>
              <Link
                href="/categories/fashion"
                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
              >
                View All Fashion →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {productCategories.Fashion.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Home & Garden Category */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Home & Garden</h3>
              <Link
                href="/categories/home-garden"
                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
              >
                View All Home & Garden →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {productCategories['Home & Garden'].map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          {/* Sports Category */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-slate-900">Sports</h3>
              <Link
                href="/categories/sports"
                className="text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
              >
                View All Sports →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {productCategories.Sports.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              href="/categories"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg inline-block"
            >
              Browse All Categories
            </Link>
          </div>
        </div>
      </section>

 {/* Features Section */}
      <section className="py-6 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">
              Why Choose Our Platform
            </h2>
            <p className="text-lg text-gray-800">
              Premium features designed for your success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Download className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">Fast Delivery</h3>
              <p className="text-gray-800 leading-relaxed text-sm">Get your orders delivered quickly with our reliable shipping partners</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">Secure Payment</h3>
              <p className="text-gray-800 leading-relaxed text-sm">Your payment information is protected with enterprise-grade encryption</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">Quality Products</h3>
              <p className="text-gray-800 leading-relaxed text-sm">Carefully curated, authentic products from trusted brands and manufacturers</p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Star className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-slate-900">Lifetime Support</h3>
              <p className="text-gray-800 leading-relaxed text-sm">Get continuous updates and premium support for all your purchases</p>
            </div>
          </div>
        </div>
      </section>
      {/* Newsletter Section */}
      {/* <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4">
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
                <button className="bg-white text-indigo-600 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300">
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

    </div>
  )
}
