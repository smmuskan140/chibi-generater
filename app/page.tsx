'use client'

import { useState, useEffect, useRef } from 'react'
import Sidebar from '@/components/Sidebar'
import ImageUpload from '@/components/ImageUpload'
import ChibiCustomizer, { ChibiCustomization } from '@/components/ChibiCustomizer'
import ChibiPreview from '@/components/ChibiPreview'
import ChibiLogo from '@/components/ChibiLogo'
import { Sparkles } from 'lucide-react'

export default function Home() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [generatedChibi, setGeneratedChibi] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [customization, setCustomization] = useState<ChibiCustomization>({
    hair: 'Short',
    hairColor: '#FFB3D9',
    clothes: 'Casual',
    clothesColor: '#B3E6FF',
    eyes: 'Round',
    skin: '#FFD9B3'
  })
  const previewTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const isInitialGenerationRef = useRef(false)

  const handleImageUpload = (file: File | null) => {
    console.log('handleImageUpload called with:', file ? file.name : 'null')
    
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please upload a valid image file (JPG, PNG, GIF, etc.)')
        return
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('Image file is too large. Please upload an image smaller than 10MB.')
        return
      }

      console.log('Starting FileReader for:', file.name)
      const reader = new FileReader()
      
      reader.onload = () => {
        console.log('FileReader onload triggered')
        if (reader.result) {
          console.log('Setting uploaded image, result length:', (reader.result as string).length)
          setUploadedImage(reader.result as string)
          setUploadedFile(file)
          setGeneratedChibi(null)
          isInitialGenerationRef.current = false
          console.log('Image state updated successfully')
        } else {
          console.error('FileReader result is null')
          alert('Failed to read image. Please try again.')
        }
      }
      
      reader.onloadend = () => {
        console.log('FileReader onloadend triggered')
        if (reader.result) {
          const result = reader.result as string
          console.log('Result type:', typeof result, 'Length:', result.length)
          if (!uploadedImage) {
            console.log('Setting image from onloadend')
            setUploadedImage(result)
            setUploadedFile(file)
            setGeneratedChibi(null)
            isInitialGenerationRef.current = false
          }
        }
      }

      reader.onerror = (error) => {
        console.error('FileReader error:', error, reader.error)
        alert('Error reading image file. Please try again.')
      }

      reader.onabort = () => {
        console.error('FileReader aborted')
        alert('Image reading was cancelled. Please try again.')
      }

      try {
        reader.readAsDataURL(file)
        console.log('FileReader.readAsDataURL called')
      } catch (error) {
        console.error('Error calling readAsDataURL:', error)
        alert('Failed to process image. Please try again.')
      }
    } else {
      console.log('Clearing uploaded image')
      setUploadedImage(null)
      setUploadedFile(null)
      setGeneratedChibi(null)
      isInitialGenerationRef.current = false
    }
  }

  // Real-time preview when customization changes
  useEffect(() => {
    // Only auto-generate if there's an uploaded image and we've generated at least once
    if (!uploadedImage || !isInitialGenerationRef.current) {
      return
    }

    // Debounce the regeneration to avoid too many calls
    if (previewTimeoutRef.current) {
      clearTimeout(previewTimeoutRef.current)
    }

    previewTimeoutRef.current = setTimeout(async () => {
      setIsGenerating(true)
      try {
        const { generateChibi } = await import('@/lib/chibiGenerator')
        const chibiDataUrl = await generateChibi(uploadedImage, customization)
        setGeneratedChibi(chibiDataUrl)
      } catch (error) {
        console.error('Error generating chibi preview:', error)
      } finally {
        setIsGenerating(false)
      }
    }, 300) // Wait 300ms after last change

    return () => {
      if (previewTimeoutRef.current) {
        clearTimeout(previewTimeoutRef.current)
      }
    }
  }, [customization, uploadedImage])

  const handleGenerateChibi = async () => {
    if (!uploadedFile || !uploadedImage) {
      alert('Please upload an image first!')
      return
    }

    console.log('Starting chibi generation...')
    setIsGenerating(true)
    
    try {
      // Import the chibi generator
      const { generateChibi } = await import('@/lib/chibiGenerator')
      
      console.log('Calling generateChibi with image length:', uploadedImage.length)
      // Generate chibi using canvas
      const chibiDataUrl = await generateChibi(uploadedImage, customization)
      
      if (chibiDataUrl) {
        console.log('Chibi generated successfully, data URL length:', chibiDataUrl.length)
        setGeneratedChibi(chibiDataUrl)
        isInitialGenerationRef.current = true // Mark that we've generated at least once
        
        // Save to gallery
        const saved = localStorage.getItem('chibiGallery')
        const gallery = saved ? JSON.parse(saved) : []
        gallery.push(chibiDataUrl)
        localStorage.setItem('chibiGallery', JSON.stringify(gallery))
        console.log('Chibi saved to gallery')
      } else {
        console.error('generateChibi returned null/undefined')
        alert('Failed to generate chibi. Please try again.')
      }
    } catch (error) {
      console.error('Error generating chibi:', error)
      alert('Failed to generate chibi. Please check the console for details.')
    } finally {
      setIsGenerating(false)
      console.log('Generation complete')
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-4">
            <ChibiLogo size={48} />
            <h1 className="text-3xl font-bold text-gray-900">Chibi Generator</h1>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Create Your Perfect Chibi Avatar
              </h2>
              <p className="text-gray-600">
                Upload your photo and we'll transform it into a cute chibi character matching your style!
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Upload & Preview */}
              <div className="space-y-6">
                <ImageUpload 
                  onImageUpload={handleImageUpload}
                  uploadedImage={uploadedImage}
                />
                {uploadedImage && (
                  <div className="text-xs text-green-600 bg-green-50 p-2 rounded">
                    ✓ Image loaded in state (length: {uploadedImage.length})
                  </div>
                )}

                <ChibiPreview
                  generatedChibi={generatedChibi}
                  isGenerating={isGenerating}
                  originalImage={uploadedImage}
                  customization={customization}
                />

                {uploadedImage && (
                  <button
                    onClick={handleGenerateChibi}
                    disabled={isGenerating}
                    className="w-full bg-pink-500 text-white py-4 rounded-xl font-semibold text-lg hover:bg-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                  >
                    {isGenerating ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        Generate Chibi
                      </>
                    )}
                  </button>
                )}
              </div>

              {/* Right Column - Customization */}
              <div>
                <ChibiCustomizer 
                  onCustomizationChange={setCustomization}
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
