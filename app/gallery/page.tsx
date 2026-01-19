'use client'

import Sidebar from '@/components/Sidebar'
import ChibiLogo from '@/components/ChibiLogo'
import { useState, useEffect } from 'react'
import { Download, Trash2, Heart } from 'lucide-react'

export default function GalleryPage() {
  const [chibis, setChibis] = useState<string[]>([])

  useEffect(() => {
    // Load saved chibis from localStorage
    const loadChibis = () => {
      const saved = localStorage.getItem('chibiGallery')
      if (saved) {
        setChibis(JSON.parse(saved))
      }
    }
    
    loadChibis()
    
    // Listen for storage changes (when new chibis are added from other tabs/pages)
    const handleStorageChange = () => {
      loadChibis()
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    // Also check periodically for changes (for same-tab updates)
    const interval = setInterval(loadChibis, 1000)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
      clearInterval(interval)
    }
  }, [])

  const handleDownload = (chibiUrl: string, index: number) => {
    const link = document.createElement('a')
    link.href = chibiUrl
    link.download = `chibi-${index + 1}.png`
    link.click()
  }

  const handleDelete = (index: number) => {
    const updated = chibis.filter((_, i) => i !== index)
    setChibis(updated)
    localStorage.setItem('chibiGallery', JSON.stringify(updated))
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-4">
            <ChibiLogo size={48} />
            <h1 className="text-3xl font-bold text-gray-900">Chibi Gallery</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Your Chibi Collection
              </h2>
              <p className="text-gray-600">
                View and manage all your generated chibi avatars
              </p>
            </div>

            {chibis.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg mb-2">No chibis yet!</p>
                <p className="text-gray-400 text-sm">
                  Generate some chibis from the home page to see them here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {chibis.map((chibi, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow relative group"
                  >
                    <div className="aspect-square bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg overflow-hidden mb-3">
                      <img
                        src={chibi}
                        alt={`Chibi ${index + 1}`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleDownload(chibi, index)}
                        className="flex-1 bg-pink-500 text-white px-3 py-2 rounded-lg hover:bg-pink-600 transition-colors flex items-center justify-center gap-1 text-sm"
                      >
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
