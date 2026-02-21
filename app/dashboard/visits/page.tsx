'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import Link from 'next/link'
import Image from 'next/image'
import {
  Building2,
  Calendar,
  MapPin,
  Users,
  MessageSquare,
  Camera,
  Plus,
  X,
  ChevronRight,
  Play,
} from 'lucide-react'
import type { Visit } from '@/lib/types'

import { Timestamp } from 'firebase/firestore'

// Mock data - will be replaced with Firebase
const mockVisits: Visit[] = [
  {
    id: 'visit-1',
    title: 'Visita Stabilimento Lamborghini',
    hostCompany: 'Automobili Lamborghini',
    date: Timestamp.fromDate(new Date('2025-11-15')),
    description: 'Tour della linea di produzione Urus e Revuelto. Focus su logistica e controllo qualità.',
    participants: ['user-1', 'user-2', 'user-3'],
    photos: [
      'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2938&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2898&auto=format&fit=crop'
    ],
    comments: [
      {
        id: 'c1',
        authorId: 'user-2',
        authorName: 'Mario Rossi',
        content: 'Incredibile livello di automazione!',
        createdAt: Timestamp.fromDate(new Date('2025-11-16')),
      }
    ],
    createdBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: 'visit-2',
    title: 'Workshop Lean @ Ducati',
    hostCompany: 'Ducati Motor Holding',
    date: Timestamp.fromDate(new Date('2025-10-20')),
    description: 'Giornata dedicata all\'applicazione del metodo Desmo. Sessione pratica in linea motori.',
    participants: ['user-1', 'user-4', 'user-5'],
    photos: [
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2940&auto=format&fit=crop'
    ],
    comments: [],
    createdBy: 'admin',
    createdAt: Timestamp.now(),
  }
]

export default function VisitsPage() {
  const { user } = useAuth()
  const [visits, setVisits] = useState<Visit[]>(mockVisits)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null)
  const [newVisit, setNewVisit] = useState({
    title: '',
    hostCompany: '',
    date: '',
    description: '',
  })

  const handleCreateVisit = async () => {
    if (!newVisit.title || !newVisit.hostCompany || !newVisit.date) return

    // Mock creation
    const visit: Visit = {
      id: `visit-${Date.now()}`,
      title: newVisit.title,
      hostCompany: newVisit.hostCompany,
      date: Timestamp.fromDate(new Date(newVisit.date)),
      description: newVisit.description,
      participants: [user?.uid || 'anon'],
      photos: [],
      comments: [],
      createdBy: user?.uid || 'anon',
      createdAt: Timestamp.now(),
    }

    setVisits(prev => [visit, ...prev])
    setShowCreateModal(false)
    setNewVisit({ title: '', hostCompany: '', date: '', description: '' })
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          VISITE AZIENDALI
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Documenta e condividi le visite alle aziende del network
        </p>
        <BrandDots className="mt-4" />
      </div>

      {/* Actions */}
      <div className="flex justify-end mb-8">
        <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
          <Plus size={20} />
          Nuova Visita
        </Button>
      </div>

      {/* Upcoming Visit Highlight */}
      <Card className="mb-8 bg-gradient-to-br from-brand-orange/5 to-brand-green/5 border border-brand-orange/20">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="text-brand-orange" size={20} />
          <span className="font-headings font-bold text-brand-orange uppercase">Prossima Visita</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="w-16 h-16 bg-brand-orange/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Building2 className="text-brand-orange" size={32} />
          </div>
          <div className="flex-1">
            <h3 className="font-headings font-bold text-2xl text-brand-gray-dark mb-1">
              Visita ATA - Modena
            </h3>
            <p className="text-brand-gray-medium mb-2">
              Scopri come Francesco e Giacomo producono trattori per NATO con 20 persone
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-brand-gray-medium">
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                Modena
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                Data da definire
              </span>
            </div>
          </div>
          <Button variant="secondary" className="flex items-center gap-2">
            Dettagli
            <ChevronRight size={16} />
          </Button>
        </div>
      </Card>

      {/* CRAL Event - 20 January 2026 */}
      <div className="mb-8">
        <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase mb-4">
          Ultimo Evento
        </h2>
        <Link href="/dashboard/visits/cral-gennaio-2026">
          <Card className="cursor-pointer group overflow-hidden">
            <div className="flex flex-col md:flex-row gap-6">
              <div className="relative w-full md:w-64 h-48 md:h-auto rounded-xl overflow-hidden flex-shrink-0">
                <Image
                  src="/images/cral-evento-20260120.jpg"
                  alt="Evento CRAL - 20 Gennaio 2026"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                    <Play className="text-brand-orange ml-1" size={20} />
                  </div>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-1 bg-brand-orange/10 text-brand-orange text-xs font-bold rounded-full uppercase">
                    Con Video
                  </span>
                </div>
                <h3 className="font-headings font-bold text-2xl text-brand-gray-dark mb-2 group-hover:text-brand-orange transition-colors">
                  LEADER CHE EVOLVONO INSIEME
                </h3>
                <p className="text-brand-gray-medium mb-3 line-clamp-2">
                  Non &quot;che siete&quot;. Che siamo. Un network di leader innovativi e coraggiosi con fame nel DNA.
                </p>
                <div className="flex flex-wrap gap-4 text-sm text-brand-gray-medium">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    20 Gennaio 2026
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={14} />
                    CRAL
                  </span>
                  <span className="flex items-center gap-1">
                    <Play size={14} />
                    3 video
                  </span>
                </div>
              </div>
              <ChevronRight className="text-brand-gray-border group-hover:text-brand-orange group-hover:translate-x-1 transition-all self-center hidden md:block" size={24} />
            </div>
          </Card>
        </Link>
      </div>

      {/* Visits List */}
      {visits.length > 0 ? (
        <div className="space-y-6">
          <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
            Visite Passate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visits.map((visit) => (
              <Card
                key={visit.id}
                className="cursor-pointer"
                onClick={() => setSelectedVisit(visit)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 className="text-brand-orange" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                      {visit.title}
                    </h3>
                    <p className="text-sm text-brand-gray-medium mb-2">
                      {visit.hostCompany}
                    </p>
                    <div className="flex flex-wrap gap-3 text-xs text-brand-gray-medium">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {visit.date.toDate().toLocaleDateString('it-IT')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users size={12} />
                        {visit.participants.length} partecipanti
                      </span>
                      <span className="flex items-center gap-1">
                        <Camera size={12} />
                        {visit.photos.length} foto
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare size={12} />
                        {visit.comments.length} commenti
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      ) : (
        <Card hover={false}>
          <div className="text-center py-12">
            <Building2 size={64} className="mx-auto mb-4 text-brand-gray-border" />
            <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-2">
              Nessuna visita documentata
            </h3>
            <p className="text-brand-gray-medium mb-4">
              Dopo la prossima visita aziendale, documentala qui per condividere
              insights e foto con tutto il network!
            </p>
          </div>
        </Card>
      )}

      {/* Create Visit Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Nuova Visita
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Titolo Visita
                </label>
                <input
                  type="text"
                  value={newVisit.title}
                  onChange={(e) => setNewVisit({ ...newVisit, title: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="Es. Visita SACMI - Imola"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Azienda Ospitante
                </label>
                <input
                  type="text"
                  value={newVisit.hostCompany}
                  onChange={(e) => setNewVisit({ ...newVisit, hostCompany: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="Es. SACMI"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Data
                </label>
                <input
                  type="date"
                  value={newVisit.date}
                  onChange={(e) => setNewVisit({ ...newVisit, date: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Descrizione
                </label>
                <textarea
                  value={newVisit.description}
                  onChange={(e) => setNewVisit({ ...newVisit, description: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  rows={4}
                  placeholder="Descrivi cosa avete visto e imparato durante la visita..."
                />
              </div>

              <Button
                onClick={handleCreateVisit}
                className="w-full"
                disabled={!newVisit.title || !newVisit.hostCompany || !newVisit.date}
              >
                Crea Visita
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Visit Detail Modal */}
      {selectedVisit && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                {selectedVisit.title}
              </h2>
              <button
                onClick={() => setSelectedVisit(null)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap gap-4 text-sm text-brand-gray-medium">
                <span className="flex items-center gap-1">
                  <Building2 size={16} />
                  {selectedVisit.hostCompany}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={16} />
                  {selectedVisit.date.toDate().toLocaleDateString('it-IT')}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={16} />
                  {selectedVisit.participants.length} partecipanti
                </span>
              </div>

              <p className="text-brand-gray-dark">{selectedVisit.description}</p>

              {/* Photos */}
              {selectedVisit.photos.length > 0 && (
                <div>
                  <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
                    Foto
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {selectedVisit.photos.map((photo, i) => (
                      <img
                        key={i}
                        src={photo}
                        alt={`Foto ${i + 1}`}
                        className="aspect-video object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Comments */}
              <div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
                  Commenti ({selectedVisit.comments.length})
                </h3>
                <div className="space-y-3">
                  {selectedVisit.comments.map((comment) => (
                    <div key={comment.id} className="bg-brand-gray-light p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-brand-gray-dark">
                          {comment.authorName}
                        </span>
                        <span className="text-xs text-brand-gray-medium">
                          {comment.createdAt.toDate().toLocaleDateString('it-IT')}
                        </span>
                      </div>
                      <p className="text-brand-gray-medium">{comment.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
