'use client'

import Sidebar from '@/components/Sidebar'
import ChibiLogo from '@/components/ChibiLogo'
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react'
import { useState, useEffect } from 'react'

interface CalendarEvent {
  id: string
  date: string
  title: string
  time?: string
  type: 'chibi' | 'reminder'
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [showEventModal, setShowEventModal] = useState(false)

  useEffect(() => {
    // Load saved events from localStorage
    const saved = localStorage.getItem('chibiCalendarEvents')
    if (saved) {
      setEvents(JSON.parse(saved))
    }
  }, [])

  const saveEvents = (newEvents: CalendarEvent[]) => {
    setEvents(newEvents)
    localStorage.setItem('chibiCalendarEvents', JSON.stringify(newEvents))
  }

  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()
  const today = new Date()

  // Get first day of month and number of days
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const daysInPreviousMonth = new Date(currentYear, currentMonth, 0).getDate()

  // Generate calendar days
  const calendarDays: (Date | null)[] = []

  // Previous month days
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarDays.push(new Date(currentYear, currentMonth - 1, daysInPreviousMonth - i))
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(new Date(currentYear, currentMonth, i))
  }

  // Next month days to fill the grid
  const remainingDays = 42 - calendarDays.length
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push(new Date(currentYear, currentMonth + 1, i))
  }

  const goToPreviousMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonth + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
  }

  const isToday = (date: Date | null) => {
    if (!date) return false
    return date.toDateString() === today.toDateString()
  }

  const isCurrentMonth = (date: Date | null) => {
    if (!date) return false
    return date.getMonth() === currentMonth
  }

  const getEventsForDate = (date: Date | null): CalendarEvent[] => {
    if (!date) return []
    const dateString = date.toISOString().split('T')[0]
    return events.filter(event => event.date === dateString)
  }

  const handleDateClick = (date: Date | null) => {
    if (date && isCurrentMonth(date)) {
      setSelectedDate(date)
      setShowEventModal(true)
    }
  }

  const handleAddEvent = (title: string, time?: string) => {
    if (!selectedDate) return
    const newEvent: CalendarEvent = {
      id: Date.now().toString(),
      date: selectedDate.toISOString().split('T')[0],
      title,
      time,
      type: 'reminder'
    }
    saveEvents([...events, newEvent])
    setShowEventModal(false)
    setSelectedDate(null)
  }

  const handleDeleteEvent = (eventId: string) => {
    saveEvents(events.filter(e => e.id !== eventId))
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-4">
            <ChibiLogo size={48} />
            <h1 className="text-3xl font-bold text-gray-900">Calendar</h1>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {/* Calendar Controls */}
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={goToPreviousMonth}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h2 className="text-2xl font-bold text-gray-900 min-w-[200px]">
                  {monthNames[currentMonth]} {currentYear}
                </h2>
                <button
                  onClick={goToNextMonth}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={goToToday}
                className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition-colors font-semibold"
              >
                Today
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              {/* Day headers */}
              <div className="grid grid-cols-7 border-b border-gray-200">
                {dayNames.map(day => (
                  <div
                    key={day}
                    className="p-3 text-center font-semibold text-gray-700 bg-gray-50"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar days */}
              <div className="grid grid-cols-7">
                {calendarDays.map((date, index) => {
                  const isCurrentMonthDay = isCurrentMonth(date)
                  const isTodayDate = isToday(date)
                  const dayEvents = getEventsForDate(date)

                  return (
                    <div
                      key={index}
                      className={`min-h-[100px] border-r border-b border-gray-200 p-2 cursor-pointer transition-colors ${
                        !isCurrentMonthDay
                          ? 'bg-gray-50 text-gray-400'
                          : 'bg-white hover:bg-gray-50'
                      }`}
                      onClick={() => handleDateClick(date)}
                    >
                      <div
                        className={`text-sm font-semibold mb-1 ${
                          isTodayDate
                            ? 'w-7 h-7 rounded-full bg-pink-500 text-white flex items-center justify-center'
                            : ''
                        }`}
                      >
                        {date?.getDate()}
                      </div>
                      <div className="space-y-1">
                        {dayEvents.slice(0, 2).map(event => (
                          <div
                            key={event.id}
                            className="text-xs px-2 py-1 rounded bg-pink-100 text-pink-700 truncate"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteEvent(event.id)
                            }}
                            title={`${event.title}${event.time ? ` - ${event.time}` : ''} (Click to delete)`}
                          >
                            {event.title}
                          </div>
                        ))}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-gray-500">
                            +{dayEvents.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Event Modal */}
            {showEventModal && selectedDate && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white rounded-xl p-6 max-w-md w-full mx-4">
                  <h3 className="text-xl font-bold mb-4">
                    Add Event - {selectedDate.toLocaleDateString()}
                  </h3>
                  <EventForm
                    onAdd={handleAddEvent}
                    onCancel={() => {
                      setShowEventModal(false)
                      setSelectedDate(null)
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

function EventForm({ onAdd, onCancel }: { onAdd: (title: string, time?: string) => void; onCancel: () => void }) {
  const [title, setTitle] = useState('')
  const [time, setTime] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim()) {
      onAdd(title.trim(), time || undefined)
      setTitle('')
      setTime('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Event Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Generate chibi avatar"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Time (optional)
        </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 bg-pink-500 text-white py-2 rounded-lg hover:bg-pink-600 transition-colors font-semibold"
        >
          Add Event
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors font-semibold"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
