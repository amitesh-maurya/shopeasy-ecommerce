import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { RotateCcw, Package, CreditCard, Clock, CheckCircle, AlertCircle } from 'lucide-react'

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Returns & Exchanges</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We want you to be completely satisfied with your purchase. Learn about our hassle-free return and exchange policy.
          </p>
        </div>

        {/* Policy Overview */}
        <div className="bg-white rounded-lg shadow p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Return Policy at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">30-Day Returns</h3>
              <p className="text-gray-600">Return most items within 30 days of delivery for a full refund.</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Free Exchanges</h3>
              <p className="text-gray-600">Exchange for different size or color at no additional cost.</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Refunds</h3>
              <p className="text-gray-600">Refunds processed within 3-5 business days of receiving your return.</p>
            </div>
          </div>
        </div>

        {/* How to Return */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">How to Return an Item</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-lg">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Log In</h3>
              <p className="text-gray-600">Sign into your account and go to your order history.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-lg">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select Item</h3>
              <p className="text-gray-600">Choose the item you want to return and select a reason.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-lg">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Print Label</h3>
              <p className="text-gray-600">Print the prepaid return shipping label we provide.</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 font-bold text-lg">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ship It</h3>
              <p className="text-gray-600">Package the item and drop it off at any post office or schedule a pickup.</p>
            </div>
          </div>
        </div>

        {/* Return Conditions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Can Be Returned</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Most Items</h3>
                  <p className="text-gray-600">Clothing, accessories, home goods, and electronics in original condition</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Unopened Items</h3>
                  <p className="text-gray-600">Items in original packaging with all tags and labels attached</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Defective Items</h3>
                  <p className="text-gray-600">Items that arrive damaged or defective, regardless of condition</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Wrong Item</h3>
                  <p className="text-gray-600">If we sent you the wrong item, we all cover return shipping</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What Cannot Be Returned</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Final Sale Items</h3>
                  <p className="text-gray-600">Items marked as final sale or clearance cannot be returned</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Personalized Items</h3>
                  <p className="text-gray-600">Custom or personalized products cannot be returned unless defective</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Used Items</h3>
                  <p className="text-gray-600">Items that show signs of wear, damage, or alteration</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-gray-900">Health & Beauty</h3>
                  <p className="text-gray-600">Opened cosmetics, skincare, or personal care items for hygiene reasons</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Exchange Information */}
        <div className="bg-white rounded-lg shadow p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Exchanges</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Size & Color Exchanges</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Exchange for different size or color at no extra cost</li>
                <li>• Original item must be in new condition</li>
                <li>• Exchange item must be same or lower price</li>
                <li>• If exchange item costs more, you pay the difference</li>
                <li>• If exchange item costs less, we all refund the difference</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Exchange Process</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Select Exchange instead of Return in your account</li>
                <li>• Choose your preferred replacement item</li>
                <li>• We all send the new item once we receive your return</li>
                <li>• Exchanges typically take 5-7 business days</li>
                <li>• You all receive tracking for both shipments</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Refund Information */}
        <div className="bg-white rounded-lg shadow p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Refund Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">We Receive Return</h3>
              <p className="text-gray-600">Our warehouse receives and inspects your returned item</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Refund Approved</h3>
              <p className="text-gray-600">Once approved, we process your refund immediately</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Money Returned</h3>
              <p className="text-gray-600">Refund appears on your original payment method in 3-5 business days</p>
            </div>
          </div>
        </div>

        {/* International Returns */}
        <div className="bg-yellow-50 rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">International Returns</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Return Process</h3>
              <p className="text-gray-600 mb-4">International customers can return items within 30 days, but are responsible for return shipping costs unless the item was defective or we sent the wrong item.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Important Notes</h3>
              <ul className="space-y-1 text-gray-600">
                <li>• You are responsible for return shipping costs</li>
                <li>• Original shipping costs are non-refundable</li>
                <li>• Customs fees are not refundable</li>
                <li>• Processing may take 7-14 business days</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center">
          <div className="bg-indigo-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Need Help with Your Return?</h2>
            <p className="text-gray-600 mb-6">
              Our customer service team is here to help make your return as easy as possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Contact Support
              </Link>
              <Link
                href="/orders"
                className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md hover:bg-indigo-50 transition-colors"
              >
                View My Orders
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}