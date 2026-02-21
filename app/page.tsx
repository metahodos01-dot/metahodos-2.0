'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'

export default function HomePage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  // Auto-redirect to dashboard if user is logged in (including demo mode)
  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-brand-gray-dark flex items-center justify-center">
        <div className="brand-dots">
          <span className="dot dot-pink animate-pulse" />
          <span className="dot dot-orange animate-pulse" style={{ animationDelay: '0.2s' }} />
          <span className="dot dot-green animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
    )
  }

  // Don't render home page if user is logged in (will redirect)
  if (user) {
    return null
  }
  return (
    <main className="min-h-screen bg-brand-gray-dark text-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        {/* Background Image with Gradient Fade - Effetto Evoluzione */}
        <div className="absolute top-0 left-0 w-[65%] h-full z-0 hidden lg:block">
          {/* Image - 80% opacità */}
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat opacity-80"
            style={{ backgroundImage: "url('/images/network-leaders.jpg')" }}
          />

          {/* Overlay leggero */}
          <div className="absolute inset-0 bg-brand-gray-dark/20" />

          {/* Gradient evoluzione sottile */}
          <div
            className="absolute inset-0 mix-blend-overlay opacity-30"
            style={{
              background: 'linear-gradient(135deg, rgba(239,111,108,0.2) 0%, rgba(248,159,90,0.15) 40%, rgba(140,198,63,0.2) 100%)'
            }}
          />

          {/* Gradient sfumatura verso destra */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, transparent 30%, #3C3C3C 90%, #3C3C3C 100%)'
            }}
          />

          {/* Gradient sfumatura verso il basso */}
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-brand-gray-dark to-transparent" />

          {/* Glow effect angolo - simboleggia il futuro/innovazione */}
          <div
            className="absolute top-1/4 right-0 w-80 h-80 rounded-full blur-[120px] opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(140,198,63,0.5) 0%, transparent 70%)'
            }}
          />
        </div>

        {/* Mobile Image - soffusa con effetto evoluzione */}
        <div className="absolute inset-0 lg:hidden">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat opacity-30 blur-[2px]"
            style={{ backgroundImage: "url('/images/network-leaders.jpg')" }}
          />
          <div className="absolute inset-0 bg-brand-gray-dark/60" />
          {/* Gradient evoluzione mobile */}
          <div
            className="absolute inset-0 mix-blend-overlay opacity-40"
            style={{
              background: 'linear-gradient(180deg, rgba(239,111,108,0.3) 0%, rgba(248,159,90,0.2) 50%, rgba(140,198,63,0.3) 100%)'
            }}
          />
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:justify-end">
            {/* Spacer for image area */}
            <div className="hidden lg:block lg:w-5/12" />

            {/* Text Content */}
            <div className="lg:w-7/12 pl-0 lg:pl-12 text-center lg:text-left mt-10 lg:mt-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 mb-8">
                <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                <span className="text-gray-300 font-bold uppercase tracking-[0.2em] text-[10px]">
                  Metahodos 2.0
                </span>
              </div>

              {/* Title */}
              <h1 className="font-headings text-[42px] md:text-[56px] lg:text-[72px] font-bold leading-[1.1] mb-6 tracking-tight">
                LEADER CHE
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-brand-pink to-brand-green">
                  EVOLVONO INSIEME
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-lg lg:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Non siete clienti. <strong className="text-white">Siamo un network</strong> di persone
                e aziende che hanno <strong className="text-brand-orange">fame nel DNA</strong>.
                Fame di innovazione, di cambiamento, di crescere.
              </p>

              {/* Brand Dots */}
              <div className="brand-dots justify-center lg:justify-start mb-10">
                <span className="dot dot-pink" />
                <span className="dot dot-orange" />
                <span className="dot dot-green" />
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link href="/login">
                  <button className="btn-primary group">
                    Accedi al Network
                    <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </button>
                </Link>
                <Link href="/lab">
                  <button className="btn-secondary">
                    Vota le Sperimentazioni AI
                  </button>
                </Link>
              </div>

              {/* Stats */}
              <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-8 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-bold text-white font-headings">15+</div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500">Aziende</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-headings">4+</div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500">Anni insieme</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white font-headings">1</div>
                  <div className="text-[10px] uppercase tracking-wider text-gray-500">Network</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-brand-orange rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Curved transition */}
      <div className="relative h-24 bg-brand-gray-dark overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-gray-light rounded-t-[50%] scale-x-150 translate-y-12" />
      </div>

      {/* Features Section */}
      <section className="py-24 bg-brand-gray-light">
        <div className="container mx-auto px-6">
          {/* Section Title */}
          <div className="text-center mb-16">
            <div className="brand-dots mb-6">
              <span className="dot dot-pink" />
              <span className="dot dot-orange" />
              <span className="dot dot-green" />
            </div>
            <h2 className="font-headings text-4xl md:text-5xl font-bold text-brand-gray-dark mb-4">
              IL TUO HUB
            </h2>
            <p className="text-brand-gray-medium text-lg max-w-2xl mx-auto">
              Tutto quello che ti serve per restare connesso con il network
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Card 1 - Materiali */}
            <Link href="/login" className="card group cursor-pointer">
              <div className="w-14 h-14 bg-brand-pink/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="font-headings text-xl font-bold text-brand-gray-dark mb-3 uppercase group-hover:text-brand-pink transition-colors">
                Materiali
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Template Agile, Hoshin Kanri, metodologie. Condividi e scarica risorse dal network.
              </p>
              <span className="inline-block mt-4 text-sm font-bold text-brand-pink opacity-0 group-hover:opacity-100 transition-opacity">
                Scopri &rarr;
              </span>
            </Link>

            {/* Card 2 - Lab AI */}
            <Link href="/login" className="card group cursor-pointer">
              <div className="w-14 h-14 bg-brand-orange/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🗳️</span>
              </div>
              <h3 className="font-headings text-xl font-bold text-brand-gray-dark mb-3 uppercase group-hover:text-brand-orange transition-colors">
                Lab AI
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Vota le sperimentazioni AI che ti interessano. Le più votate saranno i progetti del Lab!
              </p>
              <span className="inline-block mt-4 text-sm font-bold text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity">
                Scopri &rarr;
              </span>
            </Link>

            {/* Card 3 - Visite */}
            <Link href="/login" className="card group cursor-pointer">
              <div className="w-14 h-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="font-headings text-xl font-bold text-brand-gray-dark mb-3 uppercase group-hover:text-brand-green transition-colors">
                Visite
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Documenta le visite aziendali. Prossima tappa: ATA Modena - trattori per NATO con 20 persone.
              </p>
              <span className="inline-block mt-4 text-sm font-bold text-brand-green opacity-0 group-hover:opacity-100 transition-opacity">
                Scopri &rarr;
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="brand-dots mb-8">
              <span className="dot dot-pink" />
              <span className="dot dot-orange" />
              <span className="dot dot-green" />
            </div>
            <blockquote className="font-headings text-2xl md:text-3xl text-brand-gray-dark leading-relaxed mb-8">
              &ldquo;Agile non è mai stato il fine. È solo il modo pratico di
              soddisfare questa nostra <span className="text-brand-orange">indole comune</span>.&rdquo;
            </blockquote>
            <p className="text-brand-gray-medium">
              — La filosofia del Network
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-gray-dark py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="font-headings text-2xl font-bold text-white">
                METAHODOS 2.0
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                Network di Leader Innovativi
              </p>
            </div>

            <div className="brand-dots">
              <span className="dot dot-pink" />
              <span className="dot dot-orange" />
              <span className="dot dot-green" />
            </div>

            <div className="text-gray-500 text-sm mt-6 md:mt-0">
              © 2026 Metahodos 2.0. Riservato ai membri del network.
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
