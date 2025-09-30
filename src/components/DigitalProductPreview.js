'use client'

import { useState } from 'react'
import { X, Download, Eye, Lock, FileText, Star } from 'lucide-react'

export default function DigitalProductPreview({ product, isOpen, onClose, onPurchase }) {
  const [activePreviewTab, setActivePreviewTab] = useState('overview')

  if (!isOpen || !product) return null

  const previewContent = {
    overview: {
      title: 'Table of Contents',
      content: [
        'Chapter 1: Introduction to Digital Marketing',
        'Chapter 2: Understanding Your Target Audience',
        'Chapter 3: Building Your Brand Strategy',
        'Chapter 4: Social Media Marketing Mastery',
        'Chapter 5: Search Engine Optimization (SEO)',
        'Chapter 6: Content Marketing Excellence',
        'Chapter 7: Email Marketing Campaigns',
        'Chapter 8: Pay-Per-Click Advertising',
        'Chapter 9: Analytics and Performance Tracking',
        'Chapter 10: Scaling Your Digital Presence'
      ]
    },
    sample: {
      title: 'Sample Content',
      content: [
        'Digital marketing has revolutionized how businesses connect with their customers. In today\'s competitive landscape, having a strong digital presence isn\'t just an advantage—it\'s essential for survival.',
        '',
        'This comprehensive guide will take you through proven strategies that have helped thousands of businesses grow their online presence and increase revenue. From small startups to Fortune 500 companies, the principles in this book apply to organizations of all sizes.',
        '',
        'What you\'ll learn:',
        '• How to identify and understand your target audience',
        '• Creating compelling content that converts',
        '• Building a social media strategy that drives engagement',
        '• Optimizing your website for search engines',
        '• Measuring success with key performance indicators'
      ]
    },
    features: {
      title: 'What\'s Included',
      content: [
        '✓ 300+ pages of actionable content',
        '✓ Real-world case studies and examples',
        '✓ Step-by-step implementation guides',
        '✓ Templates and worksheets for immediate use',
        '✓ Bonus: Social media calendar template',
        '✓ Bonus: Email marketing templates',
        '✓ Lifetime access to updates',
        '✓ 30-day money-back guarantee'
      ]
    }
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-all duration-300">
      <div className="bg-gradient-to-br from-white/95 to-gray-50/95 backdrop-blur-md rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl border border-white/20 transform transition-all duration-300 scale-100">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200/50 bg-gradient-to-r from-purple-50/50 to-blue-50/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg">
              <FileText className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent">
                Product Preview
              </h2>
              <p className="text-sm text-gray-600">Get a taste of what&apos;s inside</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex h-[70vh]">
          {/* Left Panel - Product Info */}
          <div className="w-1/3 p-6 border-r border-gray-200/50 bg-gradient-to-br from-purple-50/30 to-blue-50/30">
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-20 h-24 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg shadow-lg flex items-center justify-center">
                  <FileText className="h-10 w-10 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 leading-tight">{product.name}</h3>
                <p className="text-sm text-purple-600 font-medium">{product.category}</p>
              </div>

              <div className="flex items-center justify-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600 font-medium">
                  {product.rating} ({product.downloads} downloads)
                </span>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center space-x-3 mb-4">
                  <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                    ₹{product.price}
                  </span>
                  {product.discount > 0 && (
                    <span className="text-sm text-gray-500 line-through">₹{product.originalPrice}</span>
                  )}
                </div>
                {product.discount > 0 && (
                  <span className="bg-gradient-to-r from-red-500/10 to-pink-500/10 text-red-600 text-sm px-3 py-1 rounded-full font-medium border border-red-200">
                    {product.discount}% OFF
                  </span>
                )}
              </div>

              <div className="space-y-3 text-sm">
                <div className="bg-white/50 backdrop-blur-sm p-3 rounded-lg border border-white/50">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Format:</span>
                    <span className="font-semibold text-gray-900">{product.format}</span>
                  </div>
                </div>
                <div className="bg-white/50 backdrop-blur-sm p-3 rounded-lg border border-white/50">
                  <div className="flex justify-between">
                    <span className="text-gray-600">File Size:</span>
                    <span className="font-semibold text-gray-900">{product.size}</span>
                  </div>
                </div>
                {product.pages && (
                  <div className="bg-white/50 backdrop-blur-sm p-3 rounded-lg border border-white/50">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pages:</span>
                      <span className="font-semibold text-gray-900">{product.pages}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-200/50">
                <div className="flex items-center space-x-2 text-blue-800">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm font-semibold">Free Preview Available</span>
                </div>
                <p className="text-xs text-blue-600 mt-1">
                  Get a taste of what&apos;s inside before you buy
                </p>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border border-yellow-200/50">
                <div className="flex items-center space-x-2 text-yellow-800">
                  <Lock className="h-4 w-4" />
                  <span className="text-sm font-semibold">Full Access After Purchase</span>
                </div>
                <p className="text-xs text-yellow-600 mt-1">
                  Instant download + lifetime access
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel - Preview Content */}
          <div className="flex-1 flex flex-col bg-white/30 backdrop-blur-sm">
            {/* Preview Tabs */}
            <div className="border-b border-gray-200/50 bg-gradient-to-r from-white/50 to-gray-50/50">
              <nav className="flex space-x-8 px-6">
                {Object.keys(previewContent).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActivePreviewTab(tab)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm transition-all ${
                      activePreviewTab === tab
                        ? 'border-purple-500 text-purple-600 bg-purple-50/50'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-purple-300'
                    }`}
                  >
                    {previewContent[tab].title}
                  </button>
                ))}
              </nav>
            </div>

            {/* Preview Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"></div>
                {previewContent[activePreviewTab].title}
              </h4>
              
              {activePreviewTab === 'overview' && (
                <div className="space-y-3">
                  {previewContent[activePreviewTab].content.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gradient-to-r hover:from-purple-50/50 hover:to-blue-50/50 rounded-lg transition-all">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              )}

              {activePreviewTab === 'sample' && (
                <div className="space-y-5">
                  {previewContent[activePreviewTab].content.map((paragraph, index) => (
                    <p key={index} className="text-gray-700 leading-relaxed text-justify">
                      {paragraph}
                    </p>
                  ))}
                  <div className="bg-gradient-to-r from-purple-50 to-blue-50 p-6 rounded-xl border-l-4 border-gradient-to-b from-purple-500 to-blue-500 shadow-sm">
                    <p className="text-sm text-gray-600 italic leading-relaxed">
                      This is just a small sample. The full guide contains detailed explanations, 
                      step-by-step instructions, and practical examples for each topic.
                    </p>
                  </div>
                </div>
              )}

              {activePreviewTab === 'features' && (
                <div className="grid grid-cols-1 gap-3">
                  {previewContent[activePreviewTab].content.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 bg-gradient-to-r from-green-50/50 to-emerald-50/50 rounded-lg border border-green-200/30">
                      <div className="text-green-600 text-lg">
                        {feature.startsWith('✓') ? '✓' : '•'}
                      </div>
                      <span className="text-gray-700 font-medium">{feature.substring(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-200/50 bg-gradient-to-r from-purple-50/30 to-blue-50/30">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              <p className="font-semibold text-gray-900">Ready to get the full version?</p>
              <p className="flex items-center gap-2 mt-1">
                <Download className="h-4 w-4 text-purple-500" />
                Instant download after purchase
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={onClose}
                className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-50 transition-all duration-300 font-medium"
              >
                Close Preview
              </button>
              <button
                onClick={() => onPurchase(product)}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-lg hover:shadow-xl"
              >
                <Download className="h-4 w-4" />
                <span>Buy Now - ₹{product.price}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}