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
  const [previousSession, setPreviousSession] = useState(null)

  // Local storage key for guest cart
  const LOCAL_CART_KEY = 'shopeasy_guest_cart'

  // Load cart from localStorage for guests
  const loadLocalCart = useCallback(() => {
    if (typeof window !== 'undefined') {
      try {
        const localCart = localStorage.getItem(LOCAL_CART_KEY)
        if (localCart) {
          const parsedCart = JSON.parse(localCart)
          setCartItems(parsedCart.items || [])
          setCartCount(parsedCart.itemCount || 0)
          setSubtotal(parsedCart.subtotal || 0)
        }
      } catch (error) {
        console.error('Error loading local cart:', error)
      }
    }
  }, [])

  // Save cart to localStorage for guests
  const saveLocalCart = useCallback((items, itemCount, subtotalAmount) => {
    if (typeof window !== 'undefined') {
      try {
        const cartData = {
          items,
          itemCount,
          subtotal: subtotalAmount,
          timestamp: Date.now()
        }
        localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cartData))
      } catch (error) {
        console.error('Error saving local cart:', error)
      }
    }
  }, [])

  // Clear local cart
  const clearLocalCart = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(LOCAL_CART_KEY)
    }
  }, [])

  // Fetch cart from server for authenticated users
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

  // Merge local cart with server cart when user logs in
  const mergeLocalCartWithServer = useCallback(async () => {
    if (!session?.user || typeof window === 'undefined') return

    try {
      const localCart = localStorage.getItem(LOCAL_CART_KEY)
      if (!localCart) return

      const parsedCart = JSON.parse(localCart)
      const localItems = parsedCart.items || []

      if (localItems.length === 0) {
        clearLocalCart()
        return
      }

      setLoading(true)

      // Add each local cart item to server cart
      for (const item of localItems) {
        try {
          await fetch('/api/cart', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ 
              productId: item.productId || item.product?.id, 
              quantity: item.quantity 
            }),
          })
        } catch (error) {
          console.error('Error merging cart item:', error)
        }
      }

      // Clear local cart after successful merge
      clearLocalCart()
      
      // Fetch updated cart from server
      await fetchCart()
    } catch (error) {
      console.error('Error merging local cart:', error)
    } finally {
      setLoading(false)
    }
  }, [session, fetchCart, clearLocalCart])

  // Handle session changes and cart management
  useEffect(() => {
    const handleSessionChange = async () => {
      if (session?.user && !previousSession?.user) {
        // User just logged in
        await mergeLocalCartWithServer()
      } else if (session?.user) {
        // User is already logged in, fetch cart
        await fetchCart()
      } else {
        // User is not logged in, load local cart
        loadLocalCart()
      }
      setPreviousSession(session)
    }

    handleSessionChange()
  }, [session, previousSession, fetchCart, loadLocalCart, mergeLocalCartWithServer])

  // Calculate cart totals for local cart
  const calculateCartTotals = useCallback((items) => {
    const itemCount = items.reduce((count, item) => count + item.quantity, 0)
    const subtotalAmount = items.reduce((total, item) => {
      const price = item.product.discount > 0 
        ? item.product.price - (item.product.price * item.product.discount / 100)
        : item.product.price
      return total + (price * item.quantity)
    }, 0)
    return { itemCount, subtotalAmount }
  }, [])

  const addToCart = async (productId, quantity = 1, productData = null) => {
    if (session?.user) {
      // User is logged in, add to server cart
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
    } else {
      // Guest user, add to local cart
      try {
        if (!productData) {
          alert('Product data is required for guest cart')
          return false
        }

        const existingItemIndex = cartItems.findIndex(item => 
          (item.productId === productId) || (item.product?.id === productId)
        )

        let updatedItems
        if (existingItemIndex >= 0) {
          // Update existing item quantity
          updatedItems = [...cartItems]
          updatedItems[existingItemIndex].quantity += quantity
        } else {
          // Add new item
          const newItem = {
            id: `local_${Date.now()}_${productId}`,
            productId,
            quantity,
            product: productData,
            userId: 'guest'
          }
          updatedItems = [...cartItems, newItem]
        }

        const { itemCount, subtotalAmount } = calculateCartTotals(updatedItems)
        
        setCartItems(updatedItems)
        setCartCount(itemCount)
        setSubtotal(subtotalAmount)
        saveLocalCart(updatedItems, itemCount, subtotalAmount)
        
        return true
      } catch (error) {
        console.error('Error adding to local cart:', error)
        alert('Failed to add item to cart')
        return false
      }
    }
  }

  const updateQuantity = async (itemId, quantity) => {
    if (session?.user) {
      // User is logged in, update server cart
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
    } else {
      // Guest user, update local cart
      try {
        if (quantity <= 0) {
          return removeFromCart(itemId)
        }

        const updatedItems = cartItems.map(item => {
          if (item.id === itemId || item.productId === itemId || item.product?.id === itemId) {
            return { ...item, quantity }
          }
          return item
        })

        const { itemCount, subtotalAmount } = calculateCartTotals(updatedItems)
        
        setCartItems(updatedItems)
        setCartCount(itemCount)
        setSubtotal(subtotalAmount)
        saveLocalCart(updatedItems, itemCount, subtotalAmount)
        
        return true
      } catch (error) {
        console.error('Error updating local cart quantity:', error)
        alert('Failed to update quantity')
        return false
      }
    }
  }

  const removeFromCart = async (itemId) => {
    if (session?.user) {
      // User is logged in, remove from server cart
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
    } else {
      // Guest user, remove from local cart
      try {
        const updatedItems = cartItems.filter(item => 
          item.id !== itemId && item.productId !== itemId && item.product?.id !== itemId
        )

        const { itemCount, subtotalAmount } = calculateCartTotals(updatedItems)
        
        setCartItems(updatedItems)
        setCartCount(itemCount)
        setSubtotal(subtotalAmount)
        saveLocalCart(updatedItems, itemCount, subtotalAmount)
        
        return true
      } catch (error) {
        console.error('Error removing from local cart:', error)
        alert('Failed to remove item from cart')
        return false
      }
    }
  }

  const clearCart = async () => {
    if (session?.user) {
      // User is logged in, clear server cart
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
    } else {
      // Guest user, clear local cart
      try {
        setCartItems([])
        setCartCount(0)
        setSubtotal(0)
        clearLocalCart()
        return true
      } catch (error) {
        console.error('Error clearing local cart:', error)
        alert('Failed to clear cart')
        return false
      }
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