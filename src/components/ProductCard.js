'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, Heart, Award } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useState, memo } from 'react'

const ProductCard = memo(function ProductCard({ product, priority = false, viewMode = 'grid' }) {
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
    const success = await addToCart(id, 1, product)
    if (success) {
      // Optional: Show success message
      console.log('Added to cart successfully')
    }
  }

  return (
    <div className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${
      viewMode === 'list' ? 'flex items-center p-4' : ''
    }`}>
      {viewMode === 'grid' ? (
        // Enhanced Grid View
        <>
          <div className="relative">
            <div className="aspect-square relative overflow-hidden">
              {imageLoading && (
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20 animate-pulse" />
              )}
              <Image
                src={imageError ? '/icon.svg' : primaryImage}
                alt={name}
                fill
                className={`object-cover transition-transform duration-500 ${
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            
            {/* Badges */}
            <div className="absolute top-3 left-3 space-y-2">
              {featured && (
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg flex items-center">
                  <Award className="h-3 w-3 mr-1" />
                  Featured
                </span>
              )}
              {discount > 0 && (
                <span className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg">
                  -{discount}%
                </span>
              )}
            </div>

            {/* Quick Actions */}
            <div className="absolute top-3 right-3 space-y-2 opacity-0 hover:opacity-100 transition-opacity duration-300">
              <button className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg hover:bg-white transition-colors">
                <Heart className="h-4 w-4 text-gray-600" />
              </button>
            </div>

            {/* Stock Status */}
            {stock === 0 && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg">Out of Stock</span>
              </div>
            )}
          </div>

          <div className="p-4">
            <Link href={`/products/${id}`}>
              <h3 className="font-bold text-lg text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                {name}
              </h3>
            </Link>
            
            <p className="text-gray-600 text-sm line-clamp-2 mb-3">
              {description}
            </p>

            {/* Rating */}
            {reviews.length > 0 && (
              <div className="flex items-center mb-3">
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
                <span className="text-sm text-gray-600 ml-2">
                  ({reviews.length})
                </span>
              </div>
            )}

            {/* Price and Actions */}
            <div className="flex items-center justify-between">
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
              
              <Link
                href={`/products/${id}`}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center space-x-1"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>View</span>
              </Link>
            </div>

            {/* Stock Status */}
            {stock <= 5 && stock > 0 && (
              <p className="text-orange-600 text-xs mt-3 bg-orange-100 px-3 py-1 rounded-full text-center">
                Only {stock} left!
              </p>
            )}
          </div>
        </>
      ) : (
        // Enhanced List View
        <>
          <div className="relative w-32 h-32 flex-shrink-0">
            <Image
              src={imageError ? '/icon.svg' : primaryImage}
              alt={name}
              fill
              className="object-cover rounded-lg"
              onError={() => setImageError(true)}
            />
            {discount > 0 && (
              <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs font-bold rounded">
                -{discount}%
              </span>
            )}
          </div>
          
          <div className="ml-6 flex-grow">
            <div className="flex items-start justify-between">
              <div className="flex-grow">
                <Link href={`/products/${id}`}>
                  <h3 className="text-xl font-bold text-gray-900 hover:text-indigo-600 transition-colors mb-2">
                    {name}
                  </h3>
                </Link>
                
                <p className="text-gray-600 mb-3 line-clamp-2">
                  {description}
                </p>

                {/* Rating */}
                {reviews.length > 0 && (
                  <div className="flex items-center mb-3">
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
                    <span className="text-sm text-gray-600 ml-2">
                      ({reviews.length} reviews)
                    </span>
                  </div>
                )}

                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-bold text-indigo-600">
                      ₹{finalPrice.toFixed(0)}
                    </span>
                    {discount > 0 && (
                      <span className="text-lg text-gray-500 line-through">
                        ₹{price.toFixed(0)}
                      </span>
                    )}
                  </div>
                  
                  {featured && (
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 text-xs font-bold rounded-full flex items-center">
                      <Award className="h-3 w-3 mr-1" />
                      Featured
                    </span>
                  )}
                </div>

                {/* Stock info */}
                {stock <= 5 && stock > 0 && (
                  <p className="text-orange-600 text-xs mt-2 bg-orange-100 px-3 py-1 rounded-full inline-block">
                    Only {stock} left!
                  </p>
                )}
              </div>
              
              <div className="flex flex-col space-y-2 ml-4">
                <Link
                  href={`/products/${id}`}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center space-x-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>View Details</span>
                </Link>
                
                <button
                  onClick={handleAddToCart}
                  disabled={stock === 0 || loading}
                  className={`px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    stock === 0 || loading
                      ? 'bg-gray-300 text-gray-600 cursor-not-allowed'
                      : 'bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-600 hover:text-white'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4" />
                  <span>{loading ? 'Adding...' : 'Add to Cart'}</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
})

export default ProductCard