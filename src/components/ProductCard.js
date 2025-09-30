'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useState, memo } from 'react'

const ProductCard = memo(function ProductCard({ product, priority = false }) {
  const { addToCart, loading } = useCart()
  const [imageLoading, setImageLoading] = useState(true)
  const [imageError, setImageError] = useState(false)
  
  const {
    id,
    name,
    description,
    price,
    discount,
    images,
    stock,
    reviews = [],
    featured
  } = product

  // Parse images if it's a JSON string (for MongoDB)
  const productImages = typeof images === 'string' ? JSON.parse(images) : images || []
  const primaryImage = productImages[0] || '/api/placeholder/300/300'
  
  // Calculate average rating
  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length 
    : 0

  // Calculate final price
  const finalPrice = discount > 0 ? price - (price * discount / 100) : price

  const handleAddToCart = async () => {
    const success = await addToCart(id, 1)
    if (success) {
      // Optional: Show success message
      console.log('Added to cart successfully')
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:scale-105 group">
      {/* Product Image */}
      <div className="relative">
        <Link href={`/products/${id}`}>
          <div className="aspect-square relative">
            {imageLoading && (
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse rounded-t-2xl" />
            )}
            <Image
              src={imageError ? '/icon.svg' : primaryImage}
              alt={name}
              fill
              className={`object-cover group-hover:scale-110 transition-transform duration-500 ${
                imageLoading ? 'opacity-0' : 'opacity-100'
              }`}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              priority={priority}
              onLoad={() => setImageLoading(false)}
              onError={() => {
                setImageError(true)
                setImageLoading(false)
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </div>
        </Link>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 space-y-2">
          {featured && (
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
              ⭐ Featured
            </span>
          )}
          {discount > 0 && (
            <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
              -{discount}%
            </span>
          )}
        </div>

        {/* Stock Status */}
        {stock === 0 && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <Link href={`/products/${id}`}>
          <h3 className="font-bold text-lg text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
            {name}
          </h3>
        </Link>
        
        <p className="text-gray-700 text-sm mt-1 line-clamp-2 mb-3 leading-relaxed">
          {description}
        </p>

        {/* Rating */}
        {reviews.length > 0 && (
          <div className="flex items-center mt-3 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(averageRating)
                      ? 'text-yellow-500 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-700 ml-2 font-medium">
              ({reviews.length})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-indigo-600">
              ₹{finalPrice.toFixed(0)}
            </span>
            {discount > 0 && (
              <span className="text-sm text-gray-500 line-through">
                ₹{price.toFixed(0)}
              </span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={stock === 0 || loading}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
              stock === 0 || loading
                ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white transform hover:scale-105 shadow-lg'
            }`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{loading ? 'Adding...' : 'Add'}</span>
          </button>
        </div>

        {/* Stock info */}
        {stock > 0 && stock <= 5 && (
          <p className="text-orange-600 text-xs mt-3 bg-orange-100 px-3 py-1 rounded-full">
            Only {stock} left in stock!
          </p>
        )}
      </div>
    </div>
  )
})

export default ProductCard