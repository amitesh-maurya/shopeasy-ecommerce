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
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Product Image */}
      <div className="relative">
        <Link href={`/products/${id}`}>
          <div className="aspect-square relative">
            {imageLoading && (
              <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-t-lg" />
            )}
            <Image
              src={imageError ? '/icon.svg' : primaryImage}
              alt={name}
              fill
              className={`object-cover hover:scale-105 transition-transform duration-300 ${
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
          </div>
        </Link>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 space-y-1">
          {featured && (
            <span className="bg-yellow-500 text-white px-2 py-1 text-xs font-semibold rounded">
              Featured
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Stock Status */}
        {stock === 0 && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-semibold">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <Link href={`/products/${id}`}>
          <h3 className="font-semibold text-lg text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2">
            {name}
          </h3>
        </Link>
        
        <p className="text-gray-600 text-sm mt-1 line-clamp-2">
          {description}
        </p>

        {/* Rating */}
        {reviews.length > 0 && (
          <div className="flex items-center mt-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(averageRating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600 ml-1">
              ({reviews.length})
            </span>
          </div>
        )}

        {/* Price */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">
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
            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium ${
              stock === 0 || loading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            } transition-colors`}
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{loading ? 'Adding...' : 'Add'}</span>
          </button>
        </div>

        {/* Stock info */}
        {stock > 0 && stock <= 5 && (
          <p className="text-orange-600 text-xs mt-2">
            Only {stock} left in stock!
          </p>
        )}
      </div>
    </div>
  )
})

export default ProductCard