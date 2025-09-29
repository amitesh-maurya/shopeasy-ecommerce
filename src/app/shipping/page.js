import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Truck, Clock, Globe, Package, Shield, Calculator } from 'lucide-react'

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shipping Information</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Learn about our shipping options, delivery times, and policies to get your orders to you quickly and safely.
          </p>
        </div>

        {/* Shipping Options */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Shipping Options</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Standard Shipping</h3>
              <p className="text-gray-600 mb-3">3-5 business days</p>
              <p className="text-2xl font-bold text-green-600 mb-2">FREE</p>
              <p className="text-sm text-gray-500">On orders over ₹4,149</p>
              <p className="text-sm text-gray-500 mt-2">₹499 for orders under ₹4,149</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Express Shipping</h3>
              <p className="text-gray-600 mb-3">1-2 business days</p>
              <p className="text-2xl font-bold text-blue-600 mb-2">₹1,079</p>
              <p className="text-sm text-gray-500">Available for most locations</p>
            </div>

            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">International</h3>
              <p className="text-gray-600 mb-3">7-14 business days</p>
              <p className="text-2xl font-bold text-purple-600 mb-2">Varies</p>
              <p className="text-sm text-gray-500">Based on destination</p>
            </div>
          </div>
        </div>

        {/* Shipping Policies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Policies</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Processing Time</h3>
                <p className="text-gray-600">Orders placed before 2 PM EST Monday-Friday are typically processed and shipped the same day. Weekend orders are processed on the next business day.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Shipping Address</h3>
                <p className="text-gray-600">Please ensure your shipping address is accurate. We are not responsible for packages delivered to incorrect addresses provided by the customer.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivery Confirmation</h3>
                <p className="text-gray-600">All shipments include tracking numbers. You all receive email notifications when your order ships and when its delivered.</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">International Shipping</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Customs & Duties</h3>
                <p className="text-gray-600">International customers are responsible for any customs fees, duties, or taxes imposed by their country. These fees are not included in our shipping charges.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Restricted Items</h3>
                <p className="text-gray-600">Some products cannot be shipped internationally due to restrictions. These limitations will be noted during checkout.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Delivery Time</h3>
                <p className="text-gray-600">International delivery times may vary due to customs processing and local postal services. Track your package for the most up-to-date information.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping Features */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose Our Shipping?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Packaging</h3>
              <p className="text-gray-600">All items are carefully packaged to ensure they arrive in perfect condition.</p>
            </div>
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-yellow-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Insured Shipments</h3>
              <p className="text-gray-600">All packages are insured against loss or damage during transit.</p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calculator className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Transparent Pricing</h3>
              <p className="text-gray-600">See exact shipping costs during checkout with no hidden fees.</p>
            </div>
          </div>
        </div>

        {/* Shipping Zones */}
        <div className="bg-white rounded-lg shadow p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Shipping Zones & Rates</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Zone</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Standard (3-5 days)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Express (1-2 days)</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Delivery Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="py-3 px-4 text-gray-600">United States</td>
                  <td className="py-3 px-4 text-gray-600">FREE over ₹4,149, ₹499 under</td>
                  <td className="py-3 px-4 text-gray-600">₹1,079</td>
                  <td className="py-3 px-4 text-gray-600">3-5 / 1-2 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-600">Canada</td>
                  <td className="py-3 px-4 text-gray-600">₹829</td>
                  <td className="py-3 px-4 text-gray-600">₹2079</td>
                  <td className="py-3 px-4 text-gray-600">5-7 / 2-3 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-600">Europe</td>
                  <td className="py-3 px-4 text-gray-600">₹1,326</td>
                  <td className="py-3 px-4 text-gray-600">₹3,319</td>
                  <td className="py-3 px-4 text-gray-600">7-10 / 3-5 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-600">Asia Pacific</td>
                  <td className="py-3 px-4 text-gray-600">₹1,659</td>
                  <td className="py-3 px-4 text-gray-600">₹4,149</td>
                  <td className="py-3 px-4 text-gray-600">10-14 / 5-7 business days</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-gray-600">Other International</td>
                  <td className="py-3 px-4 text-gray-600">₹2079</td>
                  <td className="py-3 px-4 text-gray-600">Contact us</td>
                  <td className="py-3 px-4 text-gray-600">14-21 business days</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-100 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Shipping FAQ</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I change my shipping address after placing an order?</h3>
              <p className="text-gray-600 mb-4">You can change your shipping address within 1 hour of placing your order. After that, please contact customer service immediately.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What if my package is damaged or lost?</h3>
              <p className="text-gray-600 mb-4">All packages are insured. If your package is damaged or lost, contact us within 48 hours and we all resolve the issue quickly.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Do you ship to P.O. Boxes?</h3>
              <p className="text-gray-600 mb-4">Yes, we ship to P.O. Boxes using USPS. However, express shipping options may not be available for P.O. Box addresses.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Can I schedule a specific delivery date?</h3>
              <p className="text-gray-600 mb-4">While we can not guarantee specific delivery dates, you can add delivery instructions during checkout for special requests.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}