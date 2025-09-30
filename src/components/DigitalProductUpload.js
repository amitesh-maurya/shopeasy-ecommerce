'use client'

import { useState } from 'react'
import { Upload, FileText, X, CheckCircle, AlertCircle } from 'lucide-react'

export default function DigitalProductUpload({ onUploadComplete }) {
  const [uploadState, setUploadState] = useState('idle') // idle, uploading, success, error
  const [selectedFile, setSelectedFile] = useState(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [errorMessage, setErrorMessage] = useState('')

  const handleFileSelect = (event) => {
    const file = event.target.files[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/zip', 'text/plain']
    if (!allowedTypes.includes(file.type)) {
      setErrorMessage('Only PDF, ZIP, and TXT files are allowed')
      setUploadState('error')
      return
    }

    // Validate file size (50MB max)
    const maxSize = 50 * 1024 * 1024 // 50MB
    if (file.size > maxSize) {
      setErrorMessage('File size must be less than 50MB')
      setUploadState('error')
      return
    }

    setSelectedFile(file)
    setUploadState('idle')
    setErrorMessage('')
  }

  const handleUpload = async () => {
    if (!selectedFile) return

    setUploadState('uploading')
    setUploadProgress(0)

    try {
      // Simulate upload progress
      const formData = new FormData()
      formData.append('file', selectedFile)

      // Mock upload with progress simulation
      const uploadInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(uploadInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      clearInterval(uploadInterval)
      setUploadProgress(100)
      setUploadState('success')

      // Call the parent component callback
      if (onUploadComplete) {
        onUploadComplete({
          filename: selectedFile.name,
          size: selectedFile.size,
          type: selectedFile.type,
          uploadedAt: new Date().toISOString()
        })
      }

      // Reset after success
      setTimeout(() => {
        setSelectedFile(null)
        setUploadState('idle')
        setUploadProgress(0)
      }, 2000)

    } catch (error) {
      console.error('Upload failed:', error)
      setUploadState('error')
      setErrorMessage('Upload failed. Please try again.')
    }
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    setUploadState('idle')
    setUploadProgress(0)
    setErrorMessage('')
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-6">
      <div className="text-center">
        {/* Upload Area */}
        {!selectedFile && uploadState === 'idle' && (
          <>
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <div className="mb-4">
              <label
                htmlFor="file-upload"
                className="cursor-pointer bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Choose Digital Product File
              </label>
              <input
                id="file-upload"
                type="file"
                className="hidden"
                accept=".pdf,.zip,.txt"
                onChange={handleFileSelect}
              />
            </div>
            <p className="text-sm text-gray-600">
              Upload PDF, ZIP, or TXT files up to 50MB
            </p>
          </>
        )}

        {/* File Selected */}
        {selectedFile && uploadState === 'idle' && (
          <div className="space-y-4">
            <div className="flex items-center justify-center bg-gray-50 rounded-lg p-4">
              <FileText className="h-8 w-8 text-indigo-600 mr-3" />
              <div className="text-left">
                <p className="font-medium text-gray-900">{selectedFile.name}</p>
                <p className="text-sm text-gray-600">{formatFileSize(selectedFile.size)}</p>
              </div>
              <button
                onClick={handleRemoveFile}
                className="ml-4 text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex space-x-4 justify-center">
              <button
                onClick={handleUpload}
                className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Upload File
              </button>
              <button
                onClick={handleRemoveFile}
                className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Uploading */}
        {uploadState === 'uploading' && (
          <div className="space-y-4">
            <div className="flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            </div>
            <p className="text-lg font-medium text-gray-900">Uploading...</p>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600">{uploadProgress}% complete</p>
          </div>
        )}

        {/* Success */}
        {uploadState === 'success' && (
          <div className="space-y-4">
            <CheckCircle className="mx-auto h-12 w-12 text-green-600" />
            <p className="text-lg font-medium text-green-900">Upload Successful!</p>
            <p className="text-sm text-gray-600">
              Your digital product file has been uploaded and is ready for download.
            </p>
          </div>
        )}

        {/* Error */}
        {uploadState === 'error' && (
          <div className="space-y-4">
            <AlertCircle className="mx-auto h-12 w-12 text-red-600" />
            <p className="text-lg font-medium text-red-900">Upload Failed</p>
            <p className="text-sm text-red-600">{errorMessage}</p>
            <button
              onClick={() => setUploadState('idle')}
              className="bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {/* Upload Guidelines */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Upload Guidelines:</h4>
        <ul className="text-xs text-gray-600 space-y-1">
          <li>• Supported formats: PDF, ZIP, TXT</li>
          <li>• Maximum file size: 50MB</li>
          <li>• Files are automatically scanned for security</li>
          <li>• Once uploaded, files cannot be modified</li>
          <li>• Ensure content is final before uploading</li>
        </ul>
      </div>
    </div>
  )
}