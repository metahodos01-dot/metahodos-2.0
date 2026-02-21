'use client'

import { useState, useRef } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  FileText,
  Upload,
  Download,
  Search,
  Filter,
  X,
  File,
  Presentation,
  BookOpen,
  MoreHorizontal
} from 'lucide-react'
import type { Material, MaterialCategory } from '@/lib/types'

const CATEGORIES: { value: MaterialCategory; label: string; icon: React.ElementType }[] = [
  { value: 'Template', label: 'Template', icon: File },
  { value: 'Metodologie', label: 'Metodologie', icon: BookOpen },
  { value: 'Presentazioni', label: 'Presentazioni', icon: Presentation },
  { value: 'Altro', label: 'Altro', icon: MoreHorizontal },
]

import { Timestamp } from 'firebase/firestore'

// Mock data - will be replaced with Firebase
const mockMaterials: Material[] = [
  {
    id: 'mat-1',
    title: 'Template Piano Strategico 2026',
    category: 'Template',
    tags: ['strategia', 'planning', '2026'],
    fileUrl: '#',
    fileName: 'Strategia_2026_v1.pdf',
    fileSize: 2500000,
    uploadedBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: 'mat-2',
    title: 'Introduzione al Lean Management',
    category: 'Metodologie',
    tags: ['lean', 'kaizen', 'processi'],
    fileUrl: '#',
    fileName: 'Lean_Intro.pptx',
    fileSize: 5600000,
    uploadedBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: 'mat-3',
    title: 'Report Mercato Automotive Q1',
    category: 'Presentazioni',
    tags: ['automotive', 'market', 'report'],
    fileUrl: '#',
    fileName: 'Auto_Market_Q1.pdf',
    fileSize: 1200000,
    uploadedBy: 'admin',
    createdAt: Timestamp.now(),
  },
  {
    id: 'mat-4',
    title: 'Checklist Audit Qualità',
    category: 'Template',
    tags: ['qualità', 'iso', 'audit'],
    fileUrl: '#',
    fileName: 'Quality_Checklist.xlsx',
    fileSize: 45000,
    uploadedBy: 'admin',
    createdAt: Timestamp.now(),
  },
]

export default function MaterialsPage() {
  const { user } = useAuth()
  const [materials, setMaterials] = useState<Material[]>(mockMaterials)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<MaterialCategory | 'all'>('all')
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadData, setUploadData] = useState({
    title: '',
    category: 'Template' as MaterialCategory,
    tags: '',
  })
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredMaterials = materials.filter((material) => {
    const matchesSearch = material.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      material.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || material.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
    }
  }

  const handleUpload = async () => {
    if (!selectedFile || !uploadData.title) return

    // Simulating upload locally
    const newMaterial: Material = {
      id: `mat-${Date.now()}`,
      title: uploadData.title,
      category: uploadData.category,
      tags: uploadData.tags.split(',').map(t => t.trim()).filter(Boolean),
      fileUrl: '#',
      fileName: selectedFile.name,
      fileSize: selectedFile.size,
      uploadedBy: user?.uid || 'anon',
      createdAt: Timestamp.now(),
    }

    setMaterials(prev => [newMaterial, ...prev])
    setShowUploadModal(false)
    setSelectedFile(null)
    setUploadData({ title: '', category: 'Template', tags: '' })
  }

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B'
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          MATERIALI
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Template, metodologie e risorse condivise dal network
        </p>
        <BrandDots className="mt-4" />
      </div>

      {/* Actions Bar */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gray-medium" size={20} />
          <input
            type="text"
            placeholder="Cerca materiali..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
          />
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${selectedCategory === 'all'
                ? 'bg-brand-orange text-white'
                : 'bg-white border border-brand-gray-border text-brand-gray-medium hover:border-brand-orange'
              }`}
          >
            Tutti
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${selectedCategory === cat.value
                  ? 'bg-brand-orange text-white'
                  : 'bg-white border border-brand-gray-border text-brand-gray-medium hover:border-brand-orange'
                }`}
            >
              <cat.icon size={16} />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Upload Button */}
        <Button onClick={() => setShowUploadModal(true)} className="flex items-center gap-2">
          <Upload size={20} />
          Carica
        </Button>
      </div>

      {/* Materials Grid */}
      {filteredMaterials.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMaterials.map((material) => {
            const CategoryIcon = CATEGORIES.find(c => c.value === material.category)?.icon || File
            return (
              <Card key={material.id} className="group">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <CategoryIcon className="text-brand-pink" size={24} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1 truncate">
                      {material.title}
                    </h3>
                    <p className="text-sm text-brand-gray-medium mb-2">
                      {material.category} • {formatFileSize(material.fileSize)}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {material.tags.slice(0, 3).map((tag, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 bg-brand-gray-light text-brand-gray-medium text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-brand-gray-border flex justify-between items-center">
                  <span className="text-xs text-brand-gray-medium">
                    {material.createdAt.toDate().toLocaleDateString('it-IT')}
                  </span>
                  <button className="flex items-center gap-1 text-brand-orange hover:underline text-sm font-medium">
                    <Download size={16} />
                    Scarica
                  </button>
                </div>
              </Card>
            )
          })}
        </div>
      ) : (
        <Card hover={false}>
          <div className="text-center py-12">
            <FileText size={64} className="mx-auto mb-4 text-brand-gray-border" />
            <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-2">
              {searchQuery || selectedCategory !== 'all'
                ? 'Nessun materiale trovato'
                : 'Nessun materiale ancora'}
            </h3>
            <p className="text-brand-gray-medium mb-4">
              {searchQuery || selectedCategory !== 'all'
                ? 'Prova a modificare i filtri di ricerca'
                : 'Sii il primo a condividere risorse utili con il network!'}
            </p>
            {!searchQuery && selectedCategory === 'all' && (
              <Button onClick={() => setShowUploadModal(true)}>
                Carica il primo materiale
              </Button>
            )}
          </div>
        </Card>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Carica Materiale
              </h2>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              {/* File Upload Area */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-brand-gray-border rounded-lg p-8 text-center cursor-pointer hover:border-brand-orange transition-colors"
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  onChange={handleFileSelect}
                  className="hidden"
                  accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx"
                />
                {selectedFile ? (
                  <div>
                    <File size={48} className="mx-auto mb-2 text-brand-orange" />
                    <p className="font-medium text-brand-gray-dark">{selectedFile.name}</p>
                    <p className="text-sm text-brand-gray-medium">
                      {formatFileSize(selectedFile.size)}
                    </p>
                  </div>
                ) : (
                  <div>
                    <Upload size={48} className="mx-auto mb-2 text-brand-gray-border" />
                    <p className="text-brand-gray-medium">
                      Clicca o trascina un file qui
                    </p>
                    <p className="text-xs text-brand-gray-medium mt-1">
                      PDF, Word, PowerPoint, Excel
                    </p>
                  </div>
                )}
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Titolo
                </label>
                <input
                  type="text"
                  value={uploadData.title}
                  onChange={(e) => setUploadData({ ...uploadData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="Es. Template Piano Strategico"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Categoria
                </label>
                <select
                  value={uploadData.category}
                  onChange={(e) => setUploadData({ ...uploadData, category: e.target.value as MaterialCategory })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-brand-gray-dark mb-2">
                  Tag (separati da virgola)
                </label>
                <input
                  type="text"
                  value={uploadData.tags}
                  onChange={(e) => setUploadData({ ...uploadData, tags: e.target.value })}
                  className="w-full px-4 py-3 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                  placeholder="Es. agile, strategia, planning"
                />
              </div>

              <Button
                onClick={handleUpload}
                className="w-full"
                disabled={!selectedFile || !uploadData.title}
              >
                Carica Materiale
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
