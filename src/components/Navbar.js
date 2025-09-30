'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSession, signIn, signOut } from 'next-auth/react'
import { ShoppingCart, Search, Menu, X, User, Package } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'

export default function Navbar() {
  const { data: session } = useSession()
  const { cartCount } = useCart()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-lg border-b border-gray-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <Image 
                src="/logo-horizontal.svg" 
                alt="ShopEasy" 
                width={160}
                height={40}
                className="h-8 w-auto"
                priority
              />
            </Link>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-600 bg-white shadow-sm"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-600" />
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/products" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Products
            </Link>
            <Link href="/digital-store" className="text-gray-700 hover:text-indigo-600 flex items-center space-x-1 transition-colors">
              <span>Digital Store</span>
              <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-medium">New</span>
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-indigo-600 transition-colors">
              Categories
            </Link>
            
            {/* Cart */}
            <Link href="/cart" className="relative text-gray-700 hover:text-indigo-600 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {session ? (
              <div className="flex items-center space-x-4">
                {session.user?.email === 'support.shopeasy@amiteshmaurya.com' && (
                  <Link href="/admin" className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600 transition-colors">
                    <User className="h-5 w-5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link href="/orders" className="flex items-center space-x-1 text-gray-700 hover:text-indigo-600 transition-colors">
                  <Package className="h-5 w-5" />
                  <span>Orders</span>
                </Link>
                <Link href="/profile" className="flex items-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors">
                  <User className="h-5 w-5" />
                  <span>{session.user?.name || 'Profile'}</span>
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => signIn()}
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-all"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-indigo-600 transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {/* Mobile Search */}
              <div className="relative mb-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 placeholder-gray-600 bg-white shadow-sm"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-600" />
              </div>
              
              <Link href="/products" className="block px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
                Products
              </Link>
              <Link href="/digital-store" className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
                <span>Digital Store</span>
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-medium ml-2">New</span>
              </Link>
              <Link href="/categories" className="block px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
                Categories
              </Link>
              <Link href="/cart" className="flex items-center px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Cart ({cartCount})
              </Link>
              
              {session ? (
                <div className="border-t border-gray-200 pt-4">
                  <Link href="/profile" className="block px-3 py-2 text-gray-700 hover:text-indigo-600 transition-colors">
                    Profile
                  </Link>
                  <button
                    onClick={() => signOut()}
                    className="block w-full text-left px-3 py-2 text-red-600 hover:text-red-700 transition-colors"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => signIn()}
                  className="block w-full text-left px-3 py-2 text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}