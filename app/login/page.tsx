'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn, user, loading: authLoading } = useAuth()
  const router = useRouter()

  // Redirect if already logged in
  useEffect(() => {
    if (!authLoading && user) {
      router.push('/dashboard')
    }
  }, [user, authLoading, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await signIn(email, password)
      router.push('/dashboard')
    } catch (err: any) {
      console.error(err)
      setError('Credenziali non valide. Riprova o contatta l\'admin.')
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
            <span className="text-3xl">🚀</span>
          </div>
          <h1 className="font-headings text-4xl font-bold text-white mb-2 tracking-wide">
            METAHODOS 2.0
          </h1>
          <p className="text-gray-400 text-sm uppercase tracking-widest">
            Network di Leader Innovativi
          </p>
          <BrandDots className="justify-center mt-6" />
        </div>

        {/* Card */}
        <div className="bg-white rounded-[20px] p-8 md:p-10 shadow-2xl relative overflow-hidden">
          {/* Top Border Gradient */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-pink via-brand-orange to-brand-green" />
          
          <h2 className="font-headings text-3xl font-bold text-brand-gray-dark mb-2 uppercase">
            Benvenuto
          </h2>
          <p className="text-brand-gray-medium text-base mb-8 leading-relaxed">
            Inserisci le tue credenziali per accedere al network esclusivo.
          </p>

          {error && (
            <div className="bg-red-50 border-l-4 border-brand-pink text-brand-gray-dark p-4 rounded-r mb-6 text-sm flex items-center">
               <span className="text-brand-pink mr-2">⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-brand-gray-dark mb-2 uppercase tracking-wide">
                Email Aziendale
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-body text-lg"
                placeholder="nome@azienda.com"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-sm font-bold text-brand-gray-dark uppercase tracking-wide">
                  Password
                </label>
              </div>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-5 py-3.5 bg-brand-gray-light border border-transparent rounded-xl text-brand-gray-dark focus:bg-white focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/10 transition-all outline-none font-body text-lg"
                placeholder="••••••••"
              />
            </div>

            <Button type="submit" className="w-full text-lg py-4 shadow-xl hover:shadow-2xl hover:scale-[1.02]" loading={loading}>
              Accedi al Network
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-100"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-400 font-body">Nuovo membro?</span>
            </div>
          </div>

          <div className="text-center">
             <Link href="/invite" className="inline-block text-brand-orange hover:text-brand-pink font-bold uppercase tracking-wide text-sm transition-colors border-b-2 border-transparent hover:border-brand-pink pb-0.5">
              Riscatta il tuo invito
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
