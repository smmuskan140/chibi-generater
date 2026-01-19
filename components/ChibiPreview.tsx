'use client'

import { Loader2, Download } from 'lucide-react'
import { ChibiCustomization } from './ChibiCustomizer'

interface ChibiPreviewProps {
  generatedChibi: string | null
  isGenerating: boolean
  originalImage: string | null
  customization: ChibiCustomization
}

export default function ChibiPreview({ 
  generatedChibi, 
  isGenerating, 
  originalImage,
  customization 
}: ChibiPreviewProps) {
  const handleDownload = () => {
    if (generatedChibi) {
      const link = document.createElement('a')
      link.href = generatedChibi
      link.download = 'my-chibi-avatar.png'
      link.click()
    }
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-bold mb-4">Your Chibi Avatar</h3>
      
      <div className="relative aspect-square bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center overflow-hidden">
        {isGenerating ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-pink-500 animate-spin" />
            <p className="text-gray-600">Generating your chibi...</p>
            <p className="text-sm text-gray-400">This may take a few moments</p>
          </div>
        ) : generatedChibi ? (
          <div className="relative w-full h-full">
            <img
              src={generatedChibi}
              alt="Generated Chibi"
              className="w-full h-full object-contain"
            />
            <button
              onClick={handleDownload}
              className="absolute bottom-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600 transition-colors flex items-center gap-2 shadow-lg"
            >
              <Download className="w-4 h-4" />
              Download
            </button>
          </div>
        ) : (
          <div className="text-center text-gray-400">
            <p className="text-lg mb-2">Upload an image to generate</p>
            <p className="text-sm">your chibi avatar!</p>
          </div>
        )}
      </div>
      
      {originalImage && !isGenerating && !generatedChibi && (
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700">
            Image uploaded! Click "Generate Chibi" to create your avatar.
          </p>
        </div>
      )}
    </div>
  )
}
