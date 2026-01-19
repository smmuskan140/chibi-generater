'use client'

import Sidebar from '@/components/Sidebar'
import ChibiLogo from '@/components/ChibiLogo'
import { BookOpen, PlayCircle, Sparkles, CheckCircle, ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface Tutorial {
  id: string
  title: string
  description: string
  icon: any
  duration: string
  completed: boolean
  steps: string[]
}

export default function TutorialsPage() {
  const [tutorials, setTutorials] = useState<Tutorial[]>([
    {
      id: '1',
      title: 'Getting Started with Chibi Generator',
      description: 'Learn how to create your first chibi avatar',
      icon: Sparkles,
      duration: '5 min',
      completed: false,
      steps: [
        'Upload a photo of yourself or someone you want to chibi-fy',
        'Click "Generate Chibi" to create your avatar',
        'Customize your chibi using the options panel',
        'Download your chibi when you\'re happy with it'
      ]
    },
    {
      id: '2',
      title: 'Customization Guide',
      description: 'Master all customization options',
      icon: BookOpen,
      duration: '8 min',
      completed: false,
      steps: [
        'Choose a hair style that matches your personality',
        'Pick hair and clothes colors from the palette',
        'Select eye style (Round, Almond, Big, or Narrow)',
        'Adjust skin tone to match your preference',
        'All changes update in real-time!'
      ]
    },
    {
      id: '3',
      title: 'Advanced Techniques',
      description: 'Tips for perfect chibi generation',
      icon: PlayCircle,
      duration: '10 min',
      completed: false,
      steps: [
        'Use clear, front-facing photos for best results',
        'Good lighting helps capture facial features',
        'Try different customization combinations',
        'Save your favorites to the Gallery',
        'Track your creations in the Calendar'
      ]
    },
  ])

  const [expandedTutorial, setExpandedTutorial] = useState<string | null>(null)
  const [completedSteps, setCompletedSteps] = useState<Record<string, Set<number>>>({})

  const toggleTutorial = (id: string) => {
    setExpandedTutorial(expandedTutorial === id ? null : id)
  }

  const toggleStepComplete = (tutorialId: string, stepIndex: number) => {
    setCompletedSteps(prev => {
      const newState = { ...prev }
      if (!newState[tutorialId]) {
        newState[tutorialId] = new Set()
      }
      const steps = new Set(newState[tutorialId])
      
      if (steps.has(stepIndex)) {
        steps.delete(stepIndex)
      } else {
        steps.add(stepIndex)
      }
      
      newState[tutorialId] = steps
      
      // Mark tutorial as completed if all steps are done
      const tutorial = tutorials.find(t => t.id === tutorialId)
      if (tutorial && steps.size === tutorial.steps.length) {
        setTutorials(prev => prev.map(t => 
          t.id === tutorialId ? { ...t, completed: true } : t
        ))
      } else {
        setTutorials(prev => prev.map(t => 
          t.id === tutorialId ? { ...t, completed: false } : t
        ))
      }
      
      return newState
    })
  }

  const isStepCompleted = (tutorialId: string, stepIndex: number) => {
    return completedSteps[tutorialId]?.has(stepIndex) || false
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-4">
            <ChibiLogo size={48} />
            <h1 className="text-3xl font-bold text-gray-900">Tutorials</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Learn How to Use Chibi Generator
              </h2>
              <p className="text-gray-600">
                Step-by-step guides to help you create amazing chibi avatars
              </p>
            </div>

            <div className="space-y-4">
              {tutorials.map((tutorial) => {
                const Icon = tutorial.icon
                const isExpanded = expandedTutorial === tutorial.id
                
                return (
                  <div
                    key={tutorial.id}
                    className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                  >
                    <div
                      className="p-6 cursor-pointer"
                      onClick={() => toggleTutorial(tutorial.id)}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-4 flex-1">
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            tutorial.completed ? 'bg-green-100' : 'bg-pink-100'
                          }`}>
                            <Icon className={`w-6 h-6 ${
                              tutorial.completed ? 'text-green-600' : 'text-pink-500'
                            }`} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className="text-xl font-bold text-gray-900">
                                {tutorial.title}
                              </h3>
                              {tutorial.completed && (
                                <CheckCircle className="w-5 h-5 text-green-500" />
                              )}
                            </div>
                            <p className="text-gray-600 mb-2">{tutorial.description}</p>
                            <div className="flex items-center gap-4 text-sm text-gray-500">
                              <span className="flex items-center gap-1">
                                <PlayCircle className="w-4 h-4" />
                                {tutorial.duration}
                              </span>
                              <span>{tutorial.steps.length} steps</span>
                            </div>
                          </div>
                        </div>
                        <ArrowRight
                          className={`w-6 h-6 text-gray-400 transition-transform ${
                            isExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-6 pb-6 border-t border-gray-200 pt-4">
                        <div className="space-y-3">
                          {tutorial.steps.map((step, index) => {
                            const isCompleted = isStepCompleted(tutorial.id, index)
                            return (
                              <div
                                key={index}
                                className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                              >
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    toggleStepComplete(tutorial.id, index)
                                  }}
                                  className={`mt-1 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                    isCompleted
                                      ? 'bg-pink-500 border-pink-500'
                                      : 'border-gray-300 hover:border-pink-400'
                                  }`}
                                >
                                  {isCompleted && (
                                    <CheckCircle className="w-4 h-4 text-white" />
                                  )}
                                </button>
                                <div className="flex-1">
                                  <p className={`text-gray-700 ${
                                    isCompleted ? 'line-through text-gray-400' : ''
                                  }`}>
                                    <span className="font-semibold text-pink-500">
                                      Step {index + 1}:
                                    </span>{' '}
                                    {step}
                                  </p>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
