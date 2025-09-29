'use client'

import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'

const CartContext = createContext()

export function CartProvider({ children }) {
  const { data: session } = useSession()
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const [subtotal, setSubtotal] = useState(0)

  const fetchCart = useCallback(async () => {
    if (!session?.user) return
    
    setLoading(true)
    try {
      const response = await fetch('/api/cart')
      if (response.ok) {
        const data = await response.json()
        setCartItems(data.items || [])
        setCartCount(data.itemCount || 0)
        setSubtotal(data.subtotal || 0)
      }
    } catch (error) {
      console.error('Error fetching cart:', error)
    } finally {
      setLoading(false)
    }
  }, [session])

  // Fetch cart when user logs in
  useEffect(() => {
    if (session?.user) {
      fetchCart()
    } else {
      setCartItems([])
      setCartCount(0)
      setSubtotal(0)
    }
  }, [session, fetchCart])

  const addToCart = async (productId, quantity = 1) => {
    if (!session?.user) {
      alert('Please sign in to add items to cart')
      return false
    }

    setLoading(true)
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId, quantity }),
      })

      if (response.ok) {
        await fetchCart() // Refresh cart
        return true
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to add item to cart')
        return false
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Failed to add item to cart')
      return false
    } finally {
      setLoading(false)
    }
  }

  const updateQuantity = async (itemId, quantity) => {
    if (!session?.user) return false

    setLoading(true)
    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ quantity }),
      })

      if (response.ok) {
        await fetchCart() // Refresh cart
        return true
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to update quantity')
        return false
      }
    } catch (error) {
      console.error('Error updating quantity:', error)
      alert('Failed to update quantity')
      return false
    } finally {
      setLoading(false)
    }
  }

  const removeFromCart = async (itemId) => {
    if (!session?.user) return false

    setLoading(true)
    try {
      const response = await fetch(`/api/cart/${itemId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        await fetchCart() // Refresh cart
        return true
      } else {
        const error = await response.json()
        alert(error.error || 'Failed to remove item from cart')
        return false
      }
    } catch (error) {
      console.error('Error removing from cart:', error)
      alert('Failed to remove item from cart')
      return false
    } finally {
      setLoading(false)
    }
  }

  const clearCart = async () => {
    if (!session?.user) return false

    setLoading(true)
    try {
      // Remove all items one by one
      for (const item of cartItems) {
        await fetch(`/api/cart/${item.id}`, {
          method: 'DELETE',
        })
      }
      await fetchCart() // Refresh cart
      return true
    } catch (error) {
      console.error('Error clearing cart:', error)
      return false
    } finally {
      setLoading(false)
    }
  }

  const value = {
    cartItems,
    cartCount,
    subtotal,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    fetchCart
  }

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}