'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  Lightbulb,
  Heart,
  MessageSquare,
  Plus,
  X,
  Tag,
  User,
  Calendar
} from 'lucide-react'
import type { Experience, Methodology } from '@/lib/types'

const METHODOLOGIES: Methodology[] = [
  'Agile',
  'Hoshin Kanri',
  'Obeya',
  'Lean',
  'Scrum',
  'Kanban',
  'Altro'
]

const methodologyColors: Record<Methodology, string> = {
  'Agile': 'bg-brand-orange/10 text-brand-orange',
  'Hoshin Kanri': 'bg-brand-pink/10 text-brand-pink',
  'Obeya': 'bg-brand-green/10 text-brand-green',
  'Lean': 'bg-blue-100 text-blue-600',
  'Scrum': 'bg-purple-100 text-purple-600',
  'Kanban': 'bg-yellow-100 text-yellow-600',
  'Altro': 'bg-gray-100 text-gray-600',
}

// Mock data - will be replaced with Firebase
const mockExperiences: Experience[] = []

export default function ExperiencesPage() {
  const { user } = useAuth()
  const [experiences] = useState<Experience[]>(mockExperiences)
  const [selectedMethodology, setSelectedMethodology] = useState<Methodology | 'all'>('all')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newExperience, setNewExperience] = useState({
    title: '',
    content: '',
    methodologies: [] as Methodology[],
  })

  const filteredExperiences = experiences.filter((exp) => {
    if (selectedMethodology === 'all') return true
    return exp.methodologies.includes(selectedMethodology)
  })

  const toggleMethodology = (method: Methodology) => {
    setNewExperience((prev) => ({
      ...prev,
      methodologies: prev.methodologies.includes(method)
        ? prev.methodologies.filter((m) => m !== method)
        : [...prev.methodologies, method],
    }))
  }

  const handleCreateExperience = async () => {
    if (!newExperience.title || !newExperience.content) return
    // TODO: Implement Firebase creation
    console.log('Creating experience:', newExperience)
    setShowCreateModal(false)
    setNewExperience({ title: '', content: '', methodologies: [] })
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          ESPERIENZE
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Storie di successo, lesson learned e best practice dal network
        </p>
        <BrandDots className="mt-4" />
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Methodology Filter */}
        <div className="flex-1 flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedMethodology('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              selectedMethodology === 'all'
                ? 'bg-brand-green text-white'
                : 'bg-white border border-brand-gray-border text-brand-gray-medium hover:border-brand-green'
            }`}
          >
            Tutte
          </button>
          {METHODOLOGIES.map((method) => (
            <button
              key={method}
              onClick={() => setSelectedMethodology(method)}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                selectedMethodology === method
                  ? 'bg-brand-green text-white'
                  : 'bg-white border border-brand-gray-border text-brand-gray-medium hover:border-brand-green'
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        {/* Create Button */}
        <Button onClick={() => setShowCreateModal(true)} className="flex items-center gap-2">
          <Plus size={20} />
          Condividi Esperienza
        </Button>
      </div>

      {/* Experiences List */}
      {filteredExperiences.length > 0 ? (
        <div className="space-y-6">
          {filteredExperiences.map((experience) => (
            <Card key={experience.id} className="group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="text-brand-green" size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-headings font-bold text-xl text-brand-gray-dark">
                      {experience.title}
                    </h3>
                    <button className="flex items-center gap-1 text-brand-gray-medium hover:text-brand-pink transition-colors">
                      <Heart size={18} />
                      <span className="text-sm">{experience.likes.length}</span>
                    </button>
                  </div>

                  {/* Methodologies */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {experience.methodologies.map((method) => (
                      <span
                        key={method}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${methodologyColors[method]}`}
                      >
                        {method}
                      </span>
                    ))}
                  </div>

                  {/* Content Preview */}
                  <p className="text-brand-gray-medium mb-4 line-clamp-3">
                    {experience.content}
                  </p>

                  {/* Meta */}
                  <div className="flex items-center gap-4 text-sm text-brand-gray-medium">
                    <span className="flex items-center gap-1">
                      <User size={14} />
                      {experience.authorName}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {experience.createdAt.toDate().toLocaleDateString('it-IT')}
                    </span>
                    <button className="flex items-center gap-1 hover:text-brand-orange transition-colors ml-auto">
                      <MessageSquare size={14} />
                      Commenta
                    </button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card hover={false}>
          <div className="text-center py-12">
            <Lightbulb size={64} className="mx-auto mb-4 text-brand-gray-border" />
            <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-2">
              {selectedMethodology !== 'all'
                ? 'Nessuna esperienza per questa metodologia'
                : 'Nessuna esperienza condivisa'}
            </h3>
            <p className="text-brand-gray-medium mb-4">
              {selectedMethodology !== 'all'
                ? 'Prova a filtrare per un\'altra metodologia'
                : 'Sii il primo a condividere le tue lesson learned!'}
            </p>
            {selectedMethodology === 'all' && (
              <Button onClick={() => setShowCreateModal(true)}>
                Condividi la prima esperienza
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Create Experience Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Condividi Esperienza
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
                  Titolo
                </label>
                <input
                  type="text"
                  value={newExperience.title}
                  onChange={(e) => setNewExperience({ ...newExperience, title: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
                  placeholder="Es. Come abbiamo implementato Obeya in 3 mesi"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Metodologie
                </label>
                <div className="flex flex-wrap gap-2">
                  {METHODOLOGIES.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => toggleMethodology(method)}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        newExperience.methodologies.includes(method)
                          ? methodologyColors[method]
                          : 'bg-brand-gray-light text-brand-gray-medium hover:bg-brand-gray-border'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Racconta la tua esperienza
                </label>
                <textarea
                  value={newExperience.content}
                  onChange={(e) => setNewExperience({ ...newExperience, content: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-green"
                  rows={8}
                  placeholder="Descrivi il contesto, le sfide affrontate, le soluzioni adottate e i risultati ottenuti..."
                />
                <p className="text-xs text-brand-gray-medium mt-1">
                  Suggerimento: includi dati concreti, errori commessi e cosa faresti diversamente
                </p>
              </div>

              <Button
                onClick={handleCreateExperience}
                className="w-full"
                disabled={!newExperience.title || !newExperience.content}
              >
                Pubblica Esperienza
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
