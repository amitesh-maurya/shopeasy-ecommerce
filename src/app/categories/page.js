import Link from 'next/link';



export default function CategoriesPage() {
  const categories = [
    {
      name: "Electronics",
      slug: "electronics",
      description: "Latest gadgets and technology for work and entertainment",
      productCount: "500+ Products",
      featured: ["Smartphones", "Laptops", "Smart Watches", "Tablets"],
      gradient: "from-blue-600 to-indigo-600",
      textColor: "text-blue-600"
    },
    {
      name: "Fashion",
      slug: "fashion", 
      description: "Trendy clothing and accessories for every style",
      productCount: "750+ Products",
      featured: ["Clothing", "Shoes", "Accessories", "Bags"],
      gradient: "from-pink-600 to-purple-600",
      textColor: "text-pink-600"
    },
    {
      name: "Home & Garden",
      slug: "home-garden",
      description: "Everything you need for a beautiful home and garden",
      productCount: "600+ Products",
      featured: ["Home Decor", "Garden Tools", "Furniture", "Lighting"],
      gradient: "from-green-600 to-emerald-600",
      textColor: "text-green-600"
    },
    {
      name: "Sports & Fitness",
      slug: "sports",
      description: "Premium sports equipment and fitness gear",
      productCount: "400+ Products", 
      featured: ["Fitness Equipment", "Team Sports", "Outdoor Gear", "Athletic Wear"],
      gradient: "from-orange-600 to-red-600",
      textColor: "text-orange-600"
    }
  ];

  const stats = [
    { label: "Total Categories", value: "4+" },
    { label: "Products Available", value: "2,250+" },
    { label: "Happy Customers", value: "50K+" },
    { label: "Daily Orders", value: "1,000+" }
  ];

  return (
    <div className="min-h-screen bg-white pt-[64px]">
      

      
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-6">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-blue-200 mb-4 border border-white/20">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Premium Shopping Experience
            </div>
            <h1 className="text-4xl md:text-6xl font-black mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              Shop by Category
            </h1>
            <p className="text-lg md:text-xl mb-6 text-gray-200 max-w-3xl mx-auto leading-relaxed">
              Discover thousands of premium products across our carefully curated categories, 
              designed to elevate your lifestyle
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-6">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-300 text-sm md:text-base">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    

      <div className="max-w-[1400px] mx-auto px-2 sm:px-3 lg:px-4 py-4">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Explore Our Categories
          </h2>
          <p className="text-lg text-gray-800 max-w-3xl mx-auto">
            From cutting-edge electronics to stylish fashion, beautiful home decor to sports equipment – 
            find everything you need in our comprehensive product categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {categories.map((category, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-gray-200">
              {/* Category Header with Enhanced Gradient */}
              <div className={`bg-gradient-to-br ${category.gradient} p-6 text-white relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl md:text-3xl font-black mb-3 text-white">
                    {category.name}
                  </h3>
                  <p className="text-base opacity-90 mb-4 leading-relaxed">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold border border-white/20">
                      {category.productCount}
                    </span>
                    <Link 
                      href={`/categories/${category.slug}`}
                      className="bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              </div>

              {/* Category Content */}
              <div className="p-6">
                <h4 className="text-lg font-bold text-slate-900 mb-4">
                  Featured Subcategories
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {category.featured.map((item, itemIndex) => (
                    <div key={itemIndex} className={`${category.textColor} bg-gradient-to-r from-gray-50 to-gray-100 px-4 py-2 rounded-xl text-sm font-semibold text-center hover:from-gray-100 hover:to-gray-200 transition-all duration-300 cursor-pointer transform hover:scale-105 border border-gray-200/50`}>
                      {item}
                    </div>
                  ))}
                </div>
                
                {/* View All Link */}
                <div className="mt-6 text-center">
                  <Link 
                    href={`/categories/${category.slug}`}
                    className={`${category.textColor} hover:underline font-semibold inline-flex items-center text-base group`}
                  >
                    View All {category.name} Products 
                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="bg-white backdrop-blur-xl rounded-3xl p-6 md:p-8 shadow-2xl border border-gray-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-sm font-semibold text-blue-800 mb-4">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Premium Advantages
            </div>
            <h3 className="text-2xl md:text-4xl font-black text-slate-900 mb-4 bg-gradient-to-r from-gray-900 via-blue-800 to-purple-800 bg-clip-text text-transparent">
              Why Shop Our Categories?
            </h3>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              Each category is meticulously curated with premium products, unbeatable prices, 
              and world-class customer service that exceeds expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group text-center bg-white rounded-2xl p-6 border border-gray-100 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">Quality Guaranteed</h4>
              <p className="text-gray-700 leading-relaxed text-sm">Every product undergoes rigorous quality testing and premium selection standards before reaching our valued customers.</p>
            </div>

            <div className="group text-center bg-white rounded-2xl p-6 border border-gray-100 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-green-600 transition-colors">Best Prices</h4>
              <p className="text-gray-700 leading-relaxed text-sm">Unbeatable competitive pricing across all categories with exclusive deals, seasonal discounts, and member rewards.</p>
            </div>

            <div className="group text-center bg-white rounded-2xl p-6 border border-gray-100 hover:bg-gray-50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transform group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">Latest Trends</h4>
              <p className="text-gray-700 leading-relaxed text-sm">Stay ahead of the curve with cutting-edge products, emerging trends, and exclusive early access to new releases.</p>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="relative bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 rounded-3xl p-6 md:p-8 text-white text-center mt-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-blue-200 mb-4 border border-white/20">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Exclusive Updates
            </div>
            <h3 className="text-2xl md:text-4xl font-black mb-4 bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent">
              Stay Updated
            </h3>
            <p className="text-lg text-gray-200 mb-6 max-w-3xl mx-auto leading-relaxed">
              Join our premium newsletter community and be the first to discover new products, 
              exclusive member deals, and special offers across all categories.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 bg-white/90 backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-white/30 focus:bg-white transition-all duration-300 border border-white/20"
              />
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                Subscribe Now
              </button>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}