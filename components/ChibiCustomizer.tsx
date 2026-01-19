'use client'

import { useState } from 'react'

interface ChibiCustomizerProps {
  onCustomizationChange: (customization: ChibiCustomization) => void
}

export interface ChibiCustomization {
  hair: string
  hairColor: string
  clothes: string
  clothesColor: string
  eyes: string
  skin: string
}

const hairStyles = ['Short', 'Long', 'Ponytail', 'Twintails', 'Bob', 'Curly']
const clothesStyles = ['Casual', 'Dress', 'Formal', 'Sporty', 'Cute', 'Elegant']
const eyeStyles = ['Round', 'Almond', 'Big', 'Narrow']
const colorOptions = [
  '#FFB3D9', '#FFD9B3', '#E6D9FF', '#D9FFE6', 
  '#B3E6FF', '#FFB3B3', '#FFFFFF', '#000000',
  '#8B4513', '#FFD700', '#FF69B4', '#87CEEB'
]

export default function ChibiCustomizer({ onCustomizationChange }: ChibiCustomizerProps) {
  const [customization, setCustomization] = useState<ChibiCustomization>({
    hair: 'Short',
    hairColor: '#FFB3D9',
    clothes: 'Casual',
    clothesColor: '#B3E6FF',
    eyes: 'Round',
    skin: '#FFD9B3'
  })

  const updateCustomization = (key: keyof ChibiCustomization, value: string) => {
    const updated = { ...customization, [key]: value }
    setCustomization(updated)
    onCustomizationChange(updated)
  }

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-bold mb-6">Customize Your Chibi</h3>
      
      <div className="space-y-6">
        {/* Hair Style */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Hair Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {hairStyles.map((style) => (
              <button
                key={style}
                onClick={() => updateCustomization('hair', style)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  customization.hair === style
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Hair Color */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Hair Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {colorOptions.map((color) => (
              <button
                key={color}
                onClick={() => updateCustomization('hairColor', color)}
                className={`w-10 h-10 rounded-full border-2 transition-transform ${
                  customization.hairColor === color
                    ? 'border-black scale-110 ring-2 ring-pink-300'
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Clothes Style */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Clothes Style
          </label>
          <div className="grid grid-cols-3 gap-2">
            {clothesStyles.map((style) => (
              <button
                key={style}
                onClick={() => updateCustomization('clothes', style)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  customization.clothes === style
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Clothes Color */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Clothes Color
          </label>
          <div className="flex gap-2 flex-wrap">
            {colorOptions.map((color) => (
              <button
                key={color}
                onClick={() => updateCustomization('clothesColor', color)}
                className={`w-10 h-10 rounded-full border-2 transition-transform ${
                  customization.clothesColor === color
                    ? 'border-black scale-110 ring-2 ring-pink-300'
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>

        {/* Eye Style */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Eye Style
          </label>
          <div className="grid grid-cols-2 gap-2">
            {eyeStyles.map((style) => (
              <button
                key={style}
                onClick={() => updateCustomization('eyes', style)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  customization.eyes === style
                    ? 'bg-pink-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        {/* Skin Tone */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Skin Tone
          </label>
          <div className="flex gap-2 flex-wrap">
            {['#FFD9B3', '#F4D4A6', '#E8C999', '#D4A574', '#C18F5A', '#B87C47'].map((color) => (
              <button
                key={color}
                onClick={() => updateCustomization('skin', color)}
                className={`w-10 h-10 rounded-full border-2 transition-transform ${
                  customization.skin === color
                    ? 'border-black scale-110 ring-2 ring-pink-300'
                    : 'border-gray-300 hover:scale-105'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
