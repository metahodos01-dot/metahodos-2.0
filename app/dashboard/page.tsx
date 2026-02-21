'use client'

import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { BrandDots } from '@/components/ui/BrandDots'
import Link from 'next/link'
import { FileText, Building2, Lightbulb, Calendar, ArrowRight } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="p-6 lg:p-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          BENVENUTO, {user?.name.split(' ')[0].toUpperCase()}
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Bentornato nel network di leader innovativi
        </p>
        <BrandDots className="mt-4" />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Link href="/dashboard/materials">
          <Card className="cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-12 h-12 bg-brand-pink/10 rounded-xl flex items-center justify-center mb-3">
                  <FileText className="text-brand-pink" size={24} />
                </div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                  MATERIALI
                </h3>
                <p className="text-sm text-brand-gray-medium">
                  Template e risorse
                </p>
              </div>
              <ArrowRight className="text-brand-gray-border group-hover:text-brand-pink group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Card>
        </Link>

        <Link href="/dashboard/visits">
          <Card className="cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center mb-3">
                  <Building2 className="text-brand-orange" size={24} />
                </div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                  VISITE
                </h3>
                <p className="text-sm text-brand-gray-medium">
                  Eventi e incontri
                </p>
              </div>
              <ArrowRight className="text-brand-gray-border group-hover:text-brand-orange group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Card>
        </Link>

        <Link href="/dashboard/experiences">
          <Card className="cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center mb-3">
                  <Lightbulb className="text-brand-green" size={24} />
                </div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                  ESPERIENZE
                </h3>
                <p className="text-sm text-brand-gray-medium">
                  Storie e lesson learned
                </p>
              </div>
              <ArrowRight className="text-brand-gray-border group-hover:text-brand-green group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Card>
        </Link>

        <Link href="/dashboard/lab">
          <Card className="cursor-pointer group bg-gradient-to-br from-brand-orange/5 to-brand-green/5 border border-brand-orange/20">
            <div className="flex items-center justify-between">
              <div>
                <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center mb-3">
                  <Calendar className="text-brand-orange" size={24} />
                </div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                  LAB AI
                </h3>
                <p className="text-sm text-brand-gray-medium">
                  Vota le sperimentazioni
                </p>
              </div>
              <ArrowRight className="text-brand-orange group-hover:translate-x-1 transition-all" size={20} />
            </div>
          </Card>
        </Link>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Ultimi Materiali */}
        <Card>
          <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-4 uppercase">
            Ultimi Materiali
          </h3>
          <div className="space-y-3">
            <div className="text-center py-8 text-brand-gray-medium">
              <FileText size={48} className="mx-auto mb-2 opacity-30" />
              <p>Nessun materiale ancora</p>
              <Link href="/dashboard/materials" className="text-brand-orange hover:underline text-sm mt-2 inline-block">
                Carica il primo →
              </Link>
            </div>
          </div>
        </Card>

        {/* Prossimi Eventi */}
        <Card>
          <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-4 uppercase">
            Prossimi Eventi
          </h3>
          <div className="space-y-3">
            <div className="p-4 bg-brand-orange/5 border border-brand-orange/20 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-brand-orange/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Building2 className="text-brand-orange" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-brand-gray-dark">Visita ATA - Modena</h4>
                  <p className="text-sm text-brand-gray-medium">Prossimamente</p>
                  <p className="text-xs text-brand-gray-medium mt-1">
                    Scopri come Francesco e Giacomo producono trattori per NATO con 20 persone
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card hover={false}>
          <div className="text-center">
            <div className="text-4xl font-headings font-bold text-brand-orange mb-2">15+</div>
            <div className="text-sm text-brand-gray-medium uppercase tracking-wider">Aziende nel Network</div>
          </div>
        </Card>

        <Card hover={false}>
          <div className="text-center">
            <div className="text-4xl font-headings font-bold text-brand-pink mb-2">4+</div>
            <div className="text-sm text-brand-gray-medium uppercase tracking-wider">Anni Insieme</div>
          </div>
        </Card>

        <Card hover={false}>
          <div className="text-center">
            <div className="text-4xl font-headings font-bold text-brand-green mb-2">1</div>
            <div className="text-sm text-brand-gray-medium uppercase tracking-wider">Network Unico</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
