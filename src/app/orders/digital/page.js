'use client'

import { useState, useEffect } from 'react'
import { Download, FileText, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import DigitalDownload from '@/components/DigitalDownload'

export default function DigitalOrdersPage() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all') // all, completed, pending

  useEffect(() => {
    // Simulate loading digital orders
    const fetchOrders = async () => {
      setLoading(true)
      // Mock data for digital orders
      const mockOrders = [
        {
          id: 'DO-001',
          date: '2024-01-15',
          status: 'completed',
          total: 29.99,
          currency: '₹',
          products: [
            {
              id: 1,
              name: 'Complete Digital Marketing Guide',
              type: 'E-book',
              format: 'PDF',
              size: '8.5 MB',
              downloadUrl: '/api/downloads/digital-marketing-guide',
              downloadCount: 3,
              maxDownloads: -1 // unlimited
            }
          ]
        },
        {
          id: 'DO-002',
          date: '2024-01-10',
          status: 'completed',
          total: 49.99,
          currency: '₹',
          products: [
            {
              id: 2,
              name: 'React & Next.js Masterclass',
              type: 'Course Material',
              format: 'PDF + Code',
              size: '15.2 MB',
              downloadUrl: '/api/downloads/react-nextjs-masterclass',
              downloadCount: 1,
              maxDownloads: -1
            }
          ]
        },
        {
          id: 'DO-003',
          date: '2024-01-08',
          status: 'processing',
          total: 24.99,
          currency: '₹',
          products: [
            {
              id: 3,
              name: 'UI/UX Design Handbook',
              type: 'Design Guide',
              format: 'PDF',
              size: '12.1 MB',
              downloadUrl: null, // not ready yet
              downloadCount: 0,
              maxDownloads: -1
            }
          ]
        }
      ]
      
      setTimeout(() => {
        setOrders(mockOrders)
        setLoading(false)
      }, 1000)
    }

    fetchOrders()
  }, [])

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true
    if (filter === 'completed') return order.status === 'completed'
    if (filter === 'pending') return order.status === 'processing'
    return true
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case 'processing':
        return <Clock className="h-5 w-5 text-yellow-600" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-400" />
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Ready for Download'
      case 'processing':
        return 'Processing'
      default:
        return 'Unknown'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/3 mb-6"></div>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white rounded-lg p-6 border">
                  <div className="h-6 bg-gray-300 rounded w-1/4 mb-4"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-1/3"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Digital Orders</h1>
          <p className="text-gray-600">Manage and download your purchased digital products</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setFilter('all')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'all'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All Orders ({orders.length})
              </button>
              <button
                onClick={() => setFilter('completed')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'completed'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Ready ({orders.filter(o => o.status === 'completed').length})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  filter === 'pending'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Processing ({orders.filter(o => o.status === 'processing').length})
              </button>
            </nav>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg border">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No digital orders found</h3>
              <p className="text-gray-600 mb-4">
                {filter === 'all' 
                  ? "You haven't purchased any digital products yet."
                  : `No ${filter} orders found.`
                }
              </p>
              <Link
                href="/products"
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors inline-block"
              >
                Browse Digital Products
              </Link>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order.id} className="bg-white rounded-lg shadow-sm border overflow-hidden">
                {/* Order Header */}
                <div className="px-6 py-4 border-b bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Order {order.id}</h3>
                      <div className="flex items-center mt-1 text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(order.date).toLocaleDateString()}
                        <span className="mx-2">•</span>
                        {getStatusIcon(order.status)}
                        <span className="ml-1">{getStatusText(order.status)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">
                        {order.currency}{order.total}
                      </p>
                      <p className="text-sm text-gray-600">
                        {order.products.length} item{order.products.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Products */}
                <div className="p-6">
                  <div className="space-y-4">
                    {order.products.map(product => (
                      <div key={product.id}>
                        <DigitalDownload
                          product={product}
                          isPurchased={order.status === 'completed'}
                          downloadUrl={product.downloadUrl}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Help Section */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Need Help?</h3>
          <p className="text-blue-800 mb-4">
            Having trouble with your digital downloads? Here are some quick solutions:
          </p>
          <ul className="text-blue-800 space-y-2 text-sm">
            <li>• Downloads are available immediately after purchase completion</li>
            <li>• You can re-download your products unlimited times for 1 year</li>
            <li>• If download fails, try refreshing the page and trying again</li>
            <li>• Contact support if you continue experiencing issues</li>
          </ul>
          <Link
            href="/contact"
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors inline-block"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}