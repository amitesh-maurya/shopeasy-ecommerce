'use client'

import { useState } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { ChevronDown, ChevronUp } from 'lucide-react'

const faqData = [
  {
    id: 1,
    category: 'Orders & Payment',
    questions: [
      {
        question: 'How do I place an order?',
        answer: 'Simply browse our products, add items to your cart, and proceed to checkout. You\'ll need to create an account or sign in, then provide shipping and payment information to complete your order.'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express, Discover), PayPal, and Apple Pay. All payments are processed securely through our encrypted payment system.'
      },
      {
        question: 'Can I modify or cancel my order?',
        answer: 'You can modify or cancel your order within 1 hour of placing it, as long as it hasn\'t been processed for shipping. Please contact our customer service team immediately if you need to make changes.'
      },
      {
        question: 'Why was my payment declined?',
        answer: 'Payment declines can happen for various reasons including insufficient funds, incorrect billing information, or security holds. Please contact your bank or try a different payment method.'
      }
    ]
  },
  {
    id: 2,
    category: 'Shipping & Delivery',
    questions: [
      {
        question: 'How long does shipping take?',
        answer: 'Standard shipping takes 3-5 business days, while express shipping takes 1-2 business days. International shipping varies by destination and can take 7-14 business days.'
      },
      {
        question: 'How much does shipping cost?',
        answer: 'Shipping costs vary based on your location and the shipping method selected. Standard shipping is free on orders over ₹4149. You can view exact shipping costs during checkout.'
      },
      {
        question: 'Do you ship internationally?',
        answer: 'Yes, we ship to most countries worldwide. International shipping rates and delivery times vary by destination. Additional customs fees may apply depending on your country\'s regulations.'
      },
      {
        question: 'How can I track my order?',
        answer: 'Once your order ships, you\'ll receive a confirmation email with a tracking number. You can also track your order by logging into your account and viewing your order history.'
      }
    ]
  },
  {
    id: 3,
    category: 'Returns & Exchanges',
    questions: [
      {
        question: 'What is your return policy?',
        answer: 'We offer a 30-day return policy for most items. Items must be in original condition with tags attached. Some items like personalized products or final sale items cannot be returned.'
      },
      {
        question: 'How do I return an item?',
        answer: 'To return an item, log into your account, go to your order history, and select "Return Item." Follow the instructions to print a return label and ship the item back to us.'
      },
      {
        question: 'When will I receive my refund?',
        answer: 'Refunds are processed within 3-5 business days after we receive and inspect your returned item. The refund will be credited to your original payment method.'
      },
      {
        question: 'Can I exchange an item for a different size or color?',
        answer: 'Yes, we offer exchanges for different sizes or colors within 30 days of purchase. The item must be in original condition. You can initiate an exchange through your account or contact customer service.'
      }
    ]
  },
  {
    id: 4,
    category: 'Account & Technical',
    questions: [
      {
        question: 'How do I create an account?',
        answer: 'Click "Sign In" at the top of any page, then select "Create Account." You can also sign up using your Google or GitHub account for faster registration.'
      },
      {
        question: 'I forgot my password. How do I reset it?',
        answer: 'Click "Sign In" and then "Forgot Password." Enter your email address and we\'ll send you instructions to reset your password.'
      },
      {
        question: 'How do I update my account information?',
        answer: 'Log into your account and go to "Profile" to update your personal information, shipping addresses, and payment methods.'
      },
      {
        question: 'Why can\'t I access my account?',
        answer: 'If you\'re having trouble accessing your account, try resetting your password. If the problem persists, contact our customer service team for assistance.'
      }
    ]
  },
  {
    id: 5,
    category: 'Products & Inventory',
    questions: [
      {
        question: 'Are your product images accurate?',
        answer: 'We strive to provide accurate product images and descriptions. However, colors may appear slightly different due to monitor settings. If you\'re not satisfied with your purchase, our return policy applies.'
      },
      {
        question: 'What if an item is out of stock?',
        answer: 'If an item is out of stock, you can sign up for notifications to be alerted when it\'s back in stock. We regularly restock popular items and add new products.'
      },
      {
        question: 'Do you offer product warranties?',
        answer: 'Many of our products come with manufacturer warranties. Warranty information is listed on individual product pages. For warranty claims, please contact us with your order information.'
      },
      {
        question: 'Can I get product recommendations?',
        answer: 'Yes! Our website provides personalized recommendations based on your browsing and purchase history. You can also contact our customer service team for personalized assistance.'
      }
    ]
  }
]

export default function FAQPage() {
  const [openItems, setOpenItems] = useState({})
  const [activeCategory, setActiveCategory] = useState('Orders & Payment')

  const toggleItem = (categoryId, questionIndex) => {
    const key = `${categoryId}-${questionIndex}`
    setOpenItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const activeCategoryData = faqData.find(cat => cat.category === activeCategory)

  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about shopping with ShopEasy.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Category Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
              <nav className="space-y-2">
                {faqData.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.category)}
                    className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                      activeCategory === category.category
                        ? 'bg-indigo-100 text-indigo-600 font-medium'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {category.category}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-xl font-semibold text-gray-900">{activeCategory}</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {activeCategoryData?.questions.map((item, index) => {
                    const key = `${activeCategoryData.id}-${index}`
                    const isOpen = openItems[key]

                    return (
                      <div key={index} className="border border-gray-200 rounded-lg">
                        <button
                          onClick={() => toggleItem(activeCategoryData.id, index)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-inset"
                        >
                          <span className="font-medium text-gray-900 pr-4">
                            {item.question}
                          </span>
                          {isOpen ? (
                            <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-gray-600 leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 text-center">
          <div className="bg-indigo-50 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h2>
            <p className="text-gray-600 mb-6">
              If you can not find the answer you are looking for, our customer service team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-indigo-600 text-white px-6 py-3 rounded-md hover:bg-indigo-700 transition-colors"
              >
                Contact Support
              </a>
              <a
                href="mailto:support.shopeasy@amiteshmaurya.com"
                className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-md hover:bg-indigo-50 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}