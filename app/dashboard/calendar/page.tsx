'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  Calendar as CalendarIcon,
  MapPin,
  Users,
  Check,
  X,
  Plus,
  ChevronLeft,
  ChevronRight,
  Building2,
  Beaker,
  Users2,
  MoreHorizontal
} from 'lucide-react'
import type { Event, EventType } from '@/lib/types'

import { Timestamp } from 'firebase/firestore'

const EVENT_TYPE_CONFIG: Record<EventType, { icon: React.ElementType; color: string }> = {
  'Visita aziendale': { icon: Building2, color: 'brand-orange' },
  'AI Lab': { icon: Beaker, color: 'brand-green' },
  'Incontro semestrale': { icon: Users2, color: 'brand-pink' },
  'Altro': { icon: MoreHorizontal, color: 'brand-gray-medium' },
}

// Mock events
const mockEvents: (Event & { id: string })[] = [
  {
    id: '1',
    title: 'Visita ATA - Modena',
    type: 'Visita aziendale',
    date: Timestamp.fromDate(new Date('2026-02-15')),
    location: 'Modena',
    description: 'Scopri come Francesco e Giacomo producono trattori per NATO con 20 persone',
    rsvpYes: [],
    rsvpNo: [],
    createdBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: '2',
    title: 'AI Lab - Prima Sessione',
    type: 'AI Lab',
    date: Timestamp.fromDate(new Date('2026-03-10')),
    location: 'Online',
    description: 'Lancio dei primi progetti AI votati dal network',
    rsvpYes: ['user-1'],
    rsvpNo: [],
    createdBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: '3',
    title: 'Incontro Semestrale',
    type: 'Incontro semestrale',
    date: Timestamp.fromDate(new Date('2026-06-20')),
    location: 'Da definire',
    description: 'Riunione semestrale del network per condividere risultati e pianificare il futuro',
    rsvpYes: [],
    rsvpNo: [],
    createdBy: 'admin',
    createdAt: Timestamp.now(),
  },
]

const MONTHS = [
  'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
  'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
]

const WEEKDAYS = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']

export default function CalendarPage() {
  const { user } = useAuth()
  const [events, setEvents] = useState(mockEvents)
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedEvent, setSelectedEvent] = useState<typeof mockEvents[0] | null>(null)

  const currentMonth = currentDate.getMonth()
  const currentYear = currentDate.getFullYear()

  // Get days in month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay()
  const adjustedFirstDay = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1 // Adjust for Monday start

  // Get events for this month
  const monthEvents = events.filter(e => {
    const eventDate = e.date.toDate()
    return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear
  })

  const getEventsForDay = (day: number) => {
    return monthEvents.filter(e => e.date.toDate().getDate() === day)
  }

  const navigateMonth = (direction: number) => {
    setCurrentDate(new Date(currentYear, currentMonth + direction, 1))
  }

  const handleRsvp = (eventId: string, response: 'yes' | 'no') => {
    if (!user) return

    setEvents(prevEvents => prevEvents.map(event => {
      if (event.id !== eventId) return event

      const newRsvpYes = event.rsvpYes.filter(id => id !== user.uid)
      const newRsvpNo = event.rsvpNo.filter(id => id !== user.uid)

      if (response === 'yes') {
        newRsvpYes.push(user.uid)
      } else {
        newRsvpNo.push(user.uid)
      }

      // Update selected event if it's the one being modified
      if (selectedEvent?.id === eventId) {
        setSelectedEvent({
          ...event,
          rsvpYes: newRsvpYes,
          rsvpNo: newRsvpNo
        })
      }

      return {
        ...event,
        rsvpYes: newRsvpYes,
        rsvpNo: newRsvpNo
      }
    }))
  }

  const upcomingEvents = events
    .filter(e => e.date.toDate() >= new Date())
    .sort((a, b) => a.date.toDate().getTime() - b.date.toDate().getTime())

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          CALENDARIO
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Eventi, visite e appuntamenti del network
        </p>
        <BrandDots className="mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Card hover={false}>
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => navigateMonth(-1)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                {MONTHS[currentMonth]} {currentYear}
              </h2>
              <button
                onClick={() => navigateMonth(1)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Weekday Headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {WEEKDAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-sm font-medium text-brand-gray-medium py-2"
                >
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {/* Empty cells for days before first of month */}
              {Array.from({ length: adjustedFirstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square" />
              ))}

              {/* Day cells */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1
                const dayEvents = getEventsForDay(day)
                const isToday =
                  day === new Date().getDate() &&
                  currentMonth === new Date().getMonth() &&
                  currentYear === new Date().getFullYear()

                return (
                  <div
                    key={day}
                    className={`aspect-square p-1 border border-brand-gray-border/50 rounded-lg transition-colors ${isToday ? 'bg-brand-orange/10 border-brand-orange' : 'hover:bg-brand-gray-light'
                      }`}
                  >
                    <div className={`text-sm font-medium ${isToday ? 'text-brand-orange' : 'text-brand-gray-dark'}`}>
                      {day}
                    </div>
                    {dayEvents.length > 0 && (
                      <div className="mt-1 space-y-0.5">
                        {dayEvents.slice(0, 2).map((event) => {
                          const config = EVENT_TYPE_CONFIG[event.type]
                          return (
                            <button
                              key={event.id}
                              onClick={() => setSelectedEvent(event)}
                              className={`w-full text-left text-xs px-1 py-0.5 rounded truncate bg-${config.color}/20 text-${config.color} hover:opacity-80`}
                              style={{
                                backgroundColor: `var(--color-${config.color.replace('brand-', '')})20`,
                                color: `var(--color-${config.color.replace('brand-', '')})`
                              }}
                            >
                              {event.title}
                            </button>
                          )
                        })}
                        {dayEvents.length > 2 && (
                          <div className="text-xs text-brand-gray-medium text-center">
                            +{dayEvents.length - 2}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Upcoming Events */}
        <div>
          <Card hover={false}>
            <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-4 uppercase">
              Prossimi Eventi
            </h3>
            <div className="space-y-4">
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => {
                  const config = EVENT_TYPE_CONFIG[event.type]
                  const Icon = config.icon
                  return (
                    <button
                      key={event.id}
                      onClick={() => setSelectedEvent(event)}
                      className="w-full text-left p-4 bg-brand-gray-light rounded-lg hover:bg-brand-gray-border/50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `var(--color-${config.color.replace('brand-', '')})20` }}
                        >
                          <Icon size={20} style={{ color: `var(--color-${config.color.replace('brand-', '')})` }} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-brand-gray-dark">
                            {event.title}
                          </h4>
                          <p className="text-sm text-brand-gray-medium">
                            {event.date.toDate().toLocaleDateString('it-IT', {
                              day: 'numeric',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </p>
                          <div className="flex items-center gap-1 mt-1 text-xs text-brand-gray-medium">
                            <MapPin size={12} />
                            {event.location}
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })
              ) : (
                <p className="text-center text-brand-gray-medium py-8">
                  Nessun evento in programma
                </p>
              )}
            </div>
          </Card>

          {/* Legend */}
          <Card hover={false} className="mt-4">
            <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
              Legenda
            </h3>
            <div className="space-y-2">
              {(Object.entries(EVENT_TYPE_CONFIG) as [EventType, typeof EVENT_TYPE_CONFIG[EventType]][]).map(([type, config]) => {
                const Icon = config.icon
                return (
                  <div key={type} className="flex items-center gap-2 text-sm">
                    <div
                      className="w-6 h-6 rounded flex items-center justify-center"
                      style={{ backgroundColor: `var(--color-${config.color.replace('brand-', '')})20` }}
                    >
                      <Icon size={14} style={{ color: `var(--color-${config.color.replace('brand-', '')})` }} />
                    </div>
                    <span className="text-brand-gray-medium">{type}</span>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {(() => {
                  const config = EVENT_TYPE_CONFIG[selectedEvent.type]
                  const Icon = config.icon
                  return (
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `var(--color-${config.color.replace('brand-', '')})20` }}
                    >
                      <Icon size={24} style={{ color: `var(--color-${config.color.replace('brand-', '')})` }} />
                    </div>
                  )
                })()}
                <div>
                  <span className="text-sm text-brand-gray-medium">{selectedEvent.type}</span>
                  <h2 className="font-headings font-bold text-2xl text-brand-gray-dark">
                    {selectedEvent.title}
                  </h2>
                </div>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-brand-gray-medium">
                <span className="flex items-center gap-2">
                  <CalendarIcon size={18} />
                  {selectedEvent.date.toDate().toLocaleDateString('it-IT', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={18} />
                  {selectedEvent.location}
                </span>
              </div>

              <p className="text-brand-gray-dark">{selectedEvent.description}</p>

              {/* RSVP */}
              <div className="pt-4 border-t border-brand-gray-border">
                <h3 className="font-semibold text-brand-gray-dark mb-3">Parteciperai?</h3>
                <div className="flex gap-3">
                  <Button
                    onClick={() => handleRsvp(selectedEvent.id, 'yes')}
                    variant={selectedEvent.rsvpYes.includes(user?.uid || '') ? 'primary' : 'secondary'}
                    className="flex items-center gap-2"
                  >
                    <Check size={18} />
                    Sì ({selectedEvent.rsvpYes.length})
                  </Button>
                  <Button
                    onClick={() => handleRsvp(selectedEvent.id, 'no')}
                    variant={selectedEvent.rsvpNo.includes(user?.uid || '') ? 'primary' : 'secondary'}
                    className="flex items-center gap-2"
                  >
                    <X size={18} />
                    No ({selectedEvent.rsvpNo.length})
                  </Button>
                </div>
              </div>

              {/* Participants */}
              {selectedEvent.rsvpYes.length > 0 && (
                <div>
                  <h3 className="font-semibold text-brand-gray-dark mb-2 flex items-center gap-2">
                    <Users size={18} />
                    Partecipanti confermati
                  </h3>
                  <p className="text-sm text-brand-gray-medium">
                    {selectedEvent.rsvpYes.length} {selectedEvent.rsvpYes.length === 1 ? 'persona' : 'persone'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
