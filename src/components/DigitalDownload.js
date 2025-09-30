'use client'

import { useState } from 'react'
import { Download, FileText, CheckCircle, Lock, Eye } from 'lucide-react'
import Link from 'next/link'

export default function DigitalDownload({ product, isPurchased = false, downloadUrl = null }) {
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadComplete, setDownloadComplete] = useState(false)

  const handleDownload = async () => {
    if (!downloadUrl) return

    setIsDownloading(true)
    
    try {
      // Simulate download process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Create download link
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = `${product.name}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      setDownloadComplete(true)
      setTimeout(() => setDownloadComplete(false), 3000)
    } catch (error) {
      console.error('Download failed:', error)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border">
      <div className="flex items-center mb-4">
        <FileText className="h-6 w-6 text-indigo-600 mr-3" />
        <h3 className="text-lg font-semibold text-gray-900">Digital Product Access</h3>
      </div>

      {/* Product Info */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-900 mb-2">{product.name}</h4>
        <div className="flex items-center text-sm text-gray-600 space-x-4">
          <span>Format: PDF</span>
          <span>Size: ~5-10 MB</span>
          <span>Pages: 200+</span>
        </div>
      </div>

      {/* Download Status */}
      {isPurchased ? (
        <div className="space-y-4">
          {/* Download Button */}
          <button
            onClick={handleDownload}
            disabled={isDownloading || !downloadUrl}
            className={`w-full flex items-center justify-center px-4 py-3 rounded-lg font-medium transition-colors ${
              downloadComplete
                ? 'bg-green-600 text-white'
                : isDownloading
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {downloadComplete ? (
              <>
                <CheckCircle className="h-5 w-5 mr-2" />
                Download Complete!
              </>
            ) : isDownloading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Preparing Download...
              </>
            ) : (
              <>
                <Download className="h-5 w-5 mr-2" />
                Download Now
              </>
            )}
          </button>

          {/* Additional Options */}
          <div className="flex space-x-2">
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </button>
            <button className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              Re-download
            </button>
          </div>

          {/* Download Info */}
          <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
            <p className="font-medium mb-1">Download Instructions:</p>
            <ul className="space-y-1">
              <li>• Unlimited downloads for 1 year</li>
              <li>• Works on all devices (PC, Mac, Mobile)</li>
              <li>• No DRM - you own this copy</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="text-center py-6">
          <Lock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h4 className="text-lg font-medium text-gray-900 mb-2">Purchase Required</h4>
          <p className="text-gray-600 mb-4">
            Get instant access to this digital product after purchase
          </p>
          <Link
            href="#purchase"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors inline-block"
          >
            Purchase & Download
          </Link>
        </div>
      )}
    </div>
  )
}

// Preview component for digital products
export function DigitalProductPreview({ product }) {
  return (
    <div className="bg-gray-50 rounded-lg p-6 border">
      <div className="flex items-center mb-4">
        <Eye className="h-5 w-5 text-indigo-600 mr-2" />
        <h3 className="font-semibold text-gray-900">Product Preview</h3>
      </div>
      
      {/* Sample Pages */}
      <div className="space-y-4">
        <div className="bg-white p-4 rounded border">
          <h4 className="font-medium text-gray-900 mb-2">Table of Contents</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Chapter 1: Introduction to Digital Marketing</li>
            <li>• Chapter 2: SEO Fundamentals</li>
            <li>• Chapter 3: Social Media Strategy</li>
            <li>• Chapter 4: Content Marketing</li>
            <li>• Chapter 5: Email Marketing</li>
            <li>• ... and much more</li>
          </ul>
        </div>
        
        <div className="bg-white p-4 rounded border">
          <h4 className="font-medium text-gray-900 mb-2">Sample Content</h4>
          <p className="text-sm text-gray-600 italic">
            &ldquo;Digital marketing has revolutionized how businesses connect with their audience. 
            In this comprehensive guide, you&rsquo;ll learn proven strategies that have helped thousands 
            of businesses grow their online presence...&rdquo;
          </p>
          <p className="text-xs text-gray-500 mt-2">
            This is just a small sample. The full guide contains 300+ pages of detailed content.
          </p>
        </div>
      </div>
    </div>
  )
}