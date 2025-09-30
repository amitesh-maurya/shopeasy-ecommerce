'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { useCart } from '@/contexts/CartContext'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'

export default function CartPage() {
  const { cartItems, cartCount, subtotal, loading, updateQuantity, removeFromCart } = useCart()
  const [updatingItems, setUpdatingItems] = useState(new Set())

  const handleQuantityUpdate = async (itemId, newQuantity) => {
    setUpdatingItems(prev => new Set(prev).add(itemId))
    await updateQuantity(itemId, newQuantity)
    setUpdatingItems(prev => {
      const newSet = new Set(prev)
      newSet.delete(itemId)
      return newSet
    })
  }

  const handleRemoveItem = async (itemId) => {
    setUpdatingItems(prev => new Set(prev).add(itemId))
    await removeFromCart(itemId)
    setUpdatingItems(prev => {
      const newSet = new Set(prev)
      newSet.delete(itemId)
      return newSet
    })
  }

  const calculateItemTotal = (item) => {
    const price = item.product.discount > 0 
      ? item.product.price - (item.product.price * item.product.discount / 100)
      : item.product.price
    return price * item.quantity
  }

  const shippingCost = subtotal > 4149 ? 0 : 499
  const total = subtotal + shippingCost

  if (loading && cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 pt-[70px]">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-48 mb-8"></div>
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="bg-white p-6 rounded-lg shadow">
                  <div className="flex space-x-4">
                    <div className="w-24 h-24 bg-gray-300 rounded"></div>
                    <div className="flex-1 space-y-2">
                      <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-300 rounded w-1/2"></div>
                      <div className="h-6 bg-gray-300 rounded w-1/4"></div>
                    </div>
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
    <div className="min-h-screen bg-gray-50 pt-[70px]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart {cartCount > 0 && `(${cartCount} items)`}
        </h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingBag className="mx-auto h-24 w-24 text-gray-400 mb-4" />
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Looks like you haven&apos;t added anything to your cart yet.</p>
            <Link
              href="/products"
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors inline-block"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => {
                const finalPrice = item.product.discount > 0 
                  ? item.product.price - (item.product.price * item.product.discount / 100)
                  : item.product.price
                const isUpdating = updatingItems.has(item.id)

                return (
                  <div key={item.id} className="bg-white p-6 rounded-lg shadow">
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <Link href={`/products/${item.product.id}`}>
                          <div className="w-24 h-24 relative">
                            <Image
                              src={item.product.images[0] || '/placeholder-product.jpg'}
                              alt={item.product.name}
                              fill
                              className="object-cover rounded-md"
                            />
                          </div>
                        </Link>
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <Link href={`/products/${item.product.id}`}>
                          <h3 className="text-lg font-semibold text-gray-900 hover:text-indigo-600">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-gray-600">{item.product.category.name}</p>
                        
                        <div className="flex items-center space-x-2 mt-2">
                          <span className="text-lg font-bold text-gray-900">
                            ₹{finalPrice.toFixed(0)}
                          </span>
                          {item.product.discount > 0 && (
                            <>
                              <span className="text-sm text-gray-500 line-through">
                                ₹{item.product.price.toFixed(0)}
                              </span>
                              <span className="text-sm text-red-600 font-medium">
                                -{item.product.discount}% OFF
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between sm:flex-col sm:justify-start space-y-4">
                        <div className="flex items-center border border-gray-300 rounded-md">
                          <button
                            onClick={() => handleQuantityUpdate(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1 || isUpdating}
                            className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="px-4 py-2 font-medium min-w-[3rem] text-center">
                            {isUpdating ? '...' : item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityUpdate(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock || isUpdating}
                            className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex items-center space-x-4">
                          <span className="font-semibold text-gray-900">
                            ₹{calculateItemTotal(item).toFixed(0)}
                          </span>
                          <button
                            onClick={() => handleRemoveItem(item.id)}
                            disabled={isUpdating}
                            className="text-red-600 hover:text-red-700 disabled:opacity-50"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Stock Warning */}
                    {item.product.stock <= 5 && (
                      <div className="mt-4 p-2 bg-orange-100 border border-orange-200 rounded-md">
                        <p className="text-sm text-orange-800">
                          Only {item.product.stock} left in stock!
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg shadow sticky top-4">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h2>
                
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                    <span className="font-medium">₹{subtotal.toFixed(0)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-medium">
                      {shippingCost === 0 ? 'Free' : `₹${shippingCost.toFixed(0)}`}
                    </span>
                  </div>
                  
                  {subtotal < 50 && (
                    <p className="text-sm text-gray-500">
                      Add ₹{(4149 - subtotal).toFixed(0)} more for free shipping
                    </p>
                  )}
                  
                  <div className="border-t pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>₹{total.toFixed(0)}</span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-indigo-700 transition-colors text-center block"
                >
                  Proceed to Checkout
                </Link>

                <Link
                  href="/products"
                  className="w-full mt-3 border border-gray-300 text-gray-700 py-3 px-4 rounded-md font-semibold hover:bg-gray-50 transition-colors text-center block"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  )
}