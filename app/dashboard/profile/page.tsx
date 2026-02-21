'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  User,
  Building2,
  Mail,
  Calendar,
  Edit2,
  Save,
  X,
  Shield,
  FileText,
  Lightbulb,
  Vote
} from 'lucide-react'

export default function ProfilePage() {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    company: user?.company || '',
    bio: user?.bio || '',
  })

  const handleSave = async () => {
    // TODO: Implement Firebase update
    console.log('Saving profile:', formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      company: user?.company || '',
      bio: user?.bio || '',
    })
    setIsEditing(false)
  }

  // Mock stats - will be replaced with real data
  const stats = {
    materialsUploaded: 0,
    experiencesShared: 0,
    votesGiven: 0,
    eventsAttended: 0,
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          IL MIO PROFILO
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Gestisci le tue informazioni e visualizza le tue attività
        </p>
        <BrandDots className="mt-4" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-8">
          <Card hover={false}>
            <div className="flex items-start justify-between mb-6">
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Informazioni
              </h2>
              {!isEditing ? (
                <Button
                  variant="secondary"
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-2"
                >
                  <Edit2 size={16} />
                  Modifica
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    onClick={handleCancel}
                    className="flex items-center gap-2"
                  >
                    <X size={16} />
                    Annulla
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="flex items-center gap-2"
                  >
                    <Save size={16} />
                    Salva
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-brand-orange to-brand-pink rounded-2xl flex items-center justify-center">
                  <span className="font-headings text-5xl font-bold text-white">
                    {user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 space-y-4">
                {/* Name */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-gray-medium mb-1">
                    <User size={14} />
                    Nome
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                    />
                  ) : (
                    <p className="text-lg text-brand-gray-dark font-medium">{user?.name}</p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-gray-medium mb-1">
                    <Building2 size={14} />
                    Azienda
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-2 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                      placeholder="Es. SACMI"
                    />
                  ) : (
                    <p className="text-lg text-brand-gray-dark">
                      {user?.company || <span className="text-brand-gray-medium italic">Non specificata</span>}
                    </p>
                  )}
                </div>

                {/* Email (read-only) */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-gray-medium mb-1">
                    <Mail size={14} />
                    Email
                  </label>
                  <p className="text-lg text-brand-gray-dark">{user?.email}</p>
                </div>

                {/* Bio */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-brand-gray-medium mb-1">
                    Bio
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full px-4 py-2 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                      rows={3}
                      placeholder="Racconta qualcosa di te..."
                    />
                  ) : (
                    <p className="text-brand-gray-dark">
                      {user?.bio || <span className="text-brand-gray-medium italic">Nessuna bio inserita</span>}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Role Badge */}
            <div className="mt-6 pt-6 border-t border-brand-gray-border">
              <div className="flex items-center gap-2">
                <Shield size={18} className="text-brand-orange" />
                <span className="font-medium text-brand-gray-dark">
                  {user?.role === 'admin' ? 'Amministratore' : 'Membro'}
                </span>
                <span className="text-sm text-brand-gray-medium">
                  • Membro dal{' '}
                  {user?.createdAt?.toLocaleDateString ? user.createdAt.toLocaleDateString('it-IT', {
                    month: 'long',
                    year: 'numeric'
                  }) : 'N/A'}
                </span>
              </div>
            </div>
          </Card>

          {/* Security & Notifications */}

          {/* Security */}
          <Card hover={false}>
            <div className="flex items-center gap-2 mb-6">
              <Shield size={24} className="text-brand-orange" />
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Sicurezza
              </h2>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b border-brand-gray-border">
                <div>
                  <p className="font-headings font-bold text-brand-gray-dark">Password</p>
                  <p className="text-sm text-brand-gray-medium">Ultima modifica: 3 mesi fa</p>
                </div>
                <Button variant="secondary" onClick={() => alert('Funzionalità mock: Reset Password')}>
                  Modifica
                </Button>
              </div>

              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-headings font-bold text-brand-gray-dark">Autenticazione a due fattori (2FA)</p>
                  <p className="text-sm text-brand-gray-medium">Aggiungi un livello di sicurezza al tuo account</p>
                </div>
                <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-brand-gray-border cursor-pointer transition-colors hover:bg-brand-gray-medium">
                  <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                </div>
              </div>
            </div>
          </Card>

          {/* Notifications */}
          <Card hover={false}>
            <div className="flex items-center gap-2 mb-6">
              <Mail size={24} className="text-brand-pink" />
              <h2 className="font-headings font-bold text-2xl text-brand-gray-dark uppercase">
                Notifiche
              </h2>
            </div>

            <div className="space-y-4">
              {[
                { id: 'email-news', label: 'Newsletter Metahodos', desc: 'Aggiornamenti settimanali dal network' },
                { id: 'email-activity', label: 'Attività del Network', desc: 'Nuovi materiali ed esperienze caricate' },
                { id: 'email-security', label: 'Avvisi di Sicurezza', desc: 'Login sospetti e modifiche account' }
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between py-4 border-b border-brand-gray-border last:border-0">
                  <div>
                    <p className="font-headings font-bold text-brand-gray-dark">{item.label}</p>
                    <p className="text-sm text-brand-gray-medium">{item.desc}</p>
                  </div>
                  <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-brand-green cursor-pointer">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Stats Column (moved to match layout) */}
        <div className="space-y-4">
          <Card hover={false}>
            <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-4 uppercase">
              Le tue attività
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-pink/10 rounded-lg flex items-center justify-center">
                  <FileText size={20} className="text-brand-pink" />
                </div>
                <div>
                  <p className="font-headings font-bold text-xl text-brand-gray-dark">
                    {stats.materialsUploaded}
                  </p>
                  <p className="text-sm text-brand-gray-medium">Materiali caricati</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-green/10 rounded-lg flex items-center justify-center">
                  <Lightbulb size={20} className="text-brand-green" />
                </div>
                <div>
                  <p className="font-headings font-bold text-xl text-brand-gray-dark">
                    {stats.experiencesShared}
                  </p>
                  <p className="text-sm text-brand-gray-medium">Esperienze condivise</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <Vote size={20} className="text-brand-orange" />
                </div>
                <div>
                  <p className="font-headings font-bold text-xl text-brand-gray-dark">
                    {stats.votesGiven}
                  </p>
                  <p className="text-sm text-brand-gray-medium">Voti AI Lab</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Calendar size={20} className="text-blue-600" />
                </div>
                <div>
                  <p className="font-headings font-bold text-xl text-brand-gray-dark">
                    {stats.eventsAttended}
                  </p>
                  <p className="text-sm text-brand-gray-medium">Eventi partecipati</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Links */}
          <Card hover={false}>
            <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-4 uppercase">
              Link rapidi
            </h3>
            <div className="space-y-2">
              <a
                href="/dashboard/materials"
                className="block px-4 py-2 bg-brand-gray-light rounded-lg hover:bg-brand-gray-border transition-colors text-brand-gray-dark"
              >
                I miei materiali →
              </a>
              <a
                href="/dashboard/experiences"
                className="block px-4 py-2 bg-brand-gray-light rounded-lg hover:bg-brand-gray-border transition-colors text-brand-gray-dark"
              >
                Le mie esperienze →
              </a>
              <a
                href="/dashboard/lab"
                className="block px-4 py-2 bg-brand-gray-light rounded-lg hover:bg-brand-gray-border transition-colors text-brand-gray-dark"
              >
                I miei voti Lab AI →
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
