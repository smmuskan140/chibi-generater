'use client'

import { Upload, Image as ImageIcon, X } from 'lucide-react'
import { useState, useRef } from 'react'

interface ImageUploadProps {
  onImageUpload: (file: File | null) => void
  uploadedImage?: string | null
}

export default function ImageUpload({ onImageUpload, uploadedImage }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) {
      if (file.type.startsWith('image/')) {
        console.log('File dropped:', file.name, file.type, file.size)
        onImageUpload(file)
      } else {
        alert('Please drop an image file (JPG, PNG, GIF, etc.)')
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      console.log('File selected:', file.name, file.type, file.size)
      onImageUpload(file)
    } else {
      console.log('No file selected')
    }
  }

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
    onImageUpload(null)
  }

  return (
    <div
      className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${
        isDragging
          ? 'border-pink-400 bg-pink-50'
          : uploadedImage
          ? 'border-pink-300 bg-pink-50'
          : 'border-gray-300 bg-white hover:border-pink-300 hover:bg-pink-50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={(e) => {
        // Don't trigger file input if clicking on the image or remove button
        if ((e.target as HTMLElement).closest('img') || (e.target as HTMLElement).closest('button')) {
          return
        }
        fileInputRef.current?.click()
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      {uploadedImage ? (
        <div className="relative">
          <img
            src={uploadedImage}
            alt="Uploaded"
            className="max-w-full max-h-64 mx-auto rounded-lg"
            onLoad={() => console.log('Image loaded successfully')}
            onError={(e) => {
              console.error('Image load error:', e)
              alert('Failed to load image. Please try uploading again.')
            }}
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors z-10"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="mt-2 text-sm text-gray-600 text-center">
            Image uploaded! Click "Generate Chibi" below.
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center">
            <Upload className="w-8 h-8 text-pink-500" />
          </div>
          <div>
            <p className="text-lg font-semibold text-gray-700">
              Upload your photo
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Drag and drop or click to browse
            </p>
            <p className="text-xs text-gray-400 mt-2">
              PNG, JPG, GIF up to 10MB
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
