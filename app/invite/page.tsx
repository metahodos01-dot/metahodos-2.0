'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'

function InviteContent() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token') || ''

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [inviteToken, setInviteToken] = useState(token)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { signUp } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    if (password.length < 6) {
      setError('La password deve essere di almeno 6 caratteri')
      setLoading(false)
      return
    }

    try {
      await signUp(email, password, name, inviteToken)
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'Errore durante la registrazione')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-brand-gray-dark flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-green/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-2xl mb-6 backdrop-blur-sm border border-white/10">
            <span className="text-3xl">✨</span>
          </div>
          <h1 className="font-headings text-4xl font-bold text-white mb-2 tracking-wide">
            METAHODOS 2.0
          </h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Unisciti al Network
          </p>
          <BrandDots className="justify-center mt-6" />
        </div>

        {/* Card */}
        <div className="bg-white rounded-[20px] p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Top Border Gradient */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-pink via-brand-orange to-brand-green" />

          <h2 className="font-headings text-3xl font-bold text-brand-gray-dark mb-2 uppercase">
            Completa Profilo
          </h2>
          <p className="text-brand-gray-medium text-base mb-8 leading-relaxed">
            Hai ricevuto un invito esclusivo. Completa i tuoi dati per accedere.
          </p>

          {error && (
            <div className="bg-red-50 border-l-4 border-brand-pink text-brand-gray-dark p-4 rounded-r mb-6 text-sm flex items-center">
              <span className="text-brand-pink mr-2">⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="token" className="block text-sm font-bold text-brand-gray-dark mb-1 uppercase tracking-wide">
                Codice Invito
              </label>
              <input
                type="text"
                id="token"
                value={inviteToken}
                onChange={(e) => setInviteToken(e.target.value)}
                required
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-mono text-base"
                placeholder="abc123xyz"
              />
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-bold text-brand-gray-dark mb-1 uppercase tracking-wide">
                Nome Completo
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-body text-lg"
                placeholder="Mario Rossi"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-bold text-brand-gray-dark mb-1 uppercase tracking-wide">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-body text-lg"
                placeholder="tua@email.com"
              />
              <p className="text-xs text-brand-gray-medium mt-1 ml-1 opacity-70">
                Usa l'email a cui hai ricevuto l'invito
              </p>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-bold text-brand-gray-dark mb-1 uppercase tracking-wide">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-body text-lg"
                placeholder="••••••••"
              />
              <p className="text-xs text-brand-gray-medium mt-1 ml-1 opacity-70">
                Minimo 6 caratteri
              </p>
            </div>

            <Button type="submit" className="w-full text-lg py-4 shadow-xl hover:shadow-2xl hover:scale-[1.02] mt-2" loading={loading}>
              Activa Account
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-400 font-body">Hai già un account?</span>
            </div>
          </div>

          <div className="text-center">
            <Link href="/login" className="inline-block text-brand-orange hover:text-brand-pink font-bold uppercase tracking-wide text-sm transition-colors border-b-2 border-transparent hover:border-brand-pink pb-0.5">
              Accedi qui
            </Link>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center mt-8">
          <p className="text-white/40 text-xs">
            &copy; 2026 Metahodos. Accesso riservato.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function InvitePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-brand-gray-dark flex items-center justify-center p-6">
        <div className="text-white animate-pulse">Caricamento invito...</div>
      </div>
    }>
      <InviteContent />
    </Suspense>
  )
}
