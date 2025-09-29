import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
          
          <div className="text-gray-600 mb-6">
            <p className="mb-4">Last updated: September 29, 2025</p>
            <p>Welcome to ShopEasy! These Terms of Service Terms govern your use of our website and services. By accessing or using our platform, you agree to be bound by these Terms.</p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600">By creating an account, making a purchase, or using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms. If you do not agree with any part of these Terms, you may not use our services.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Eligibility</h2>
              <p className="text-gray-600 mb-4">To use our services, you must:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Be at least 18 years old or have parental/guardian consent</li>
                <li>Provide accurate and truthful information</li>
                <li>Have the legal capacity to enter into binding agreements</li>
                <li>Not be prohibited from using our services under applicable law</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Account Registration</h2>
              <p className="text-gray-600 mb-4">When creating an account, you agree to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain and update your information as needed</li>
                <li>Keep your login credentials secure and confidential</li>
                <li>Accept responsibility for all activities under your account</li>
                <li>Notify us immediately of any unauthorized use</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Products and Services</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Product Information</h3>
                  <p className="text-gray-600">We strive to provide accurate product descriptions, images, and pricing. However, we do not warrant that all information is error-free, complete, or current. We reserve the right to correct errors and update information at any time.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Availability</h3>
                  <p className="text-gray-600">Product availability is subject to change without notice. We reserve the right to limit quantities, discontinue products, or refuse orders at our discretion.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Pricing</h3>
                  <p className="text-gray-600">Prices are subject to change without notice. In case of pricing errors, we reserve the right to cancel orders or request payment of the correct price.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Orders and Payment</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Acceptance</h3>
                  <p className="text-gray-600">Your order constitutes an offer to purchase products. We reserve the right to accept or decline orders for any reason, including stock availability, payment verification, or suspected fraudulent activity.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Payment Terms</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>Payment is due at the time of order</li>
                    <li>We accept major credit cards and other specified payment methods</li>
                    <li>You authorize us to charge your payment method for all fees and taxes</li>
                    <li>You are responsible for any payment processing fees</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Shipping and Delivery</h2>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Shipping costs and delivery times are estimates and may vary</li>
                <li>Risk of loss transfers to you upon delivery to the carrier</li>
                <li>We are not responsible for delays caused by shipping carriers</li>
                <li>You are responsible for providing accurate shipping information</li>
                <li>Additional customs fees may apply for international orders</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Returns and Refunds</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Return Policy</h3>
                  <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                    <li>Items may be returned within 30 days of delivery</li>
                    <li>Items must be in original condition with tags attached</li>
                    <li>Some items may be excluded from returns (final sale, personalized items)</li>
                    <li>Return shipping costs may be your responsibility</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Refunds</h3>
                  <p className="text-gray-600">Refunds will be processed to the original payment method within 5-10 business days after we receive and inspect the returned items.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Prohibited Uses</h2>
              <p className="text-gray-600 mb-4">You may not use our services to:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on intellectual property rights</li>
                <li>Transmit harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt our services</li>
                <li>Use automated systems to access our platform without permission</li>
                <li>Engage in fraudulent or deceptive practices</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Intellectual Property</h2>
              <p className="text-gray-600 mb-4">All content on our platform, including text, images, logos, and software, is protected by intellectual property rights. You may not:</p>
              <ul className="list-disc list-inside text-gray-600 space-y-1 ml-4">
                <li>Reproduce, distribute, or modify our content without permission</li>
                <li>Use our trademarks or logos without authorization</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Create derivative works based on our content</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Disclaimers and Limitation of Liability</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Disclaimers</h3>
                  <p className="text-gray-600">Our services are provided as is without warranties of any kind. We disclaim all warranties, express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement.</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Limitation of Liability</h3>
                  <p className="text-gray-600">To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Indemnification</h2>
              <p className="text-gray-600">You agree to indemnify and hold us harmless from any claims, damages, or expenses arising from your use of our services, violation of these Terms, or infringement of any rights of another party.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Termination</h2>
              <p className="text-gray-600">We may terminate or suspend your account and access to our services at any time, with or without cause, and with or without notice. Upon termination, your right to use our services will cease immediately.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Governing Law</h2>
              <p className="text-gray-600">These Terms are governed by and construed in accordance with the laws of the State of California, without regard to conflict of law principles. Any disputes will be resolved in the courts of California.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Changes to Terms</h2>
              <p className="text-gray-600">We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Your continued use of our services after changes constitutes acceptance of the new Terms.</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact Information</h2>
              <p className="text-gray-600 mb-4">If you have questions about these Terms, please contact us:</p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-600"><strong>Email:</strong> legal.shopeasy@amiteshmaurya.com</p>
                <p className="text-gray-600"><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p className="text-gray-600"><strong>Address:</strong> 123 Commerce Street, Suite 100, San Francisco, CA 94105</p>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}