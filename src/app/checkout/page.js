'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'


import { useCart } from '@/contexts/CartContext'
import { CreditCard, Shield } from 'lucide-react'
export default function CheckoutPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const { cartItems, subtotal, clearCart } = useCart()
  const [loading, setLoading] = useState(false)
  useEffect(() => {
    if (!session) {
      router.push('/auth/signin')
      return
    }
    if (cartItems.length === 0) {
      router.push('/cart')
      return
    }
  }, [session, cartItems, router])
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethod: 'card' }),
      })
      if (response.ok) {
        const order = await response.json()
        await clearCart()
        router.push(`/orders/${order.id}`)
      } else {
        alert('Failed to place order')
      }
    } catch (error) {
      console.error('Error placing order:', error)
      alert('Failed to place order')
    } finally {
      setLoading(false)
    }
  }
  const shippingCost = 5.99
  const tax = subtotal * 0.08
  const total = subtotal + shippingCost + tax
  if (!session || cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 py-8">
          <div className="text-center py-16">
            <p className="text-gray-800">Loading...</p>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <div className="max-w-[1400px] mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Checkout</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Information
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-md">
                  <p className="text-sm text-gray-800">Demo Mode: Payment is simulated</p>
                </div>
                <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-colors">
                  {loading ? 'Processing...' : 'Place Order'}
                </button>
              </form>
            </div>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-green-600 mr-2" />
                <p className="text-sm text-green-700">Secure payment processing</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div className="flex-1">
                    <p className="font-medium">{item.product.name}</p>
                    <p className="text-gray-800">Qty: {item.quantity}</p>
                  </div>
                  <span className="font-medium">{(item.product.price * item.quantity).toFixed(0)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2 border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-800">Subtotal</span>
                <span className="font-medium">{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Shipping</span>
                <span className="font-medium">{shippingCost.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-800">Tax</span>
                <span className="font-medium">{tax.toFixed(0)}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span>{total.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
