'use client'

import { Card } from '@/components/ui/Card'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  Wrench,
  ExternalLink,
  LayoutDashboard,
  ClipboardCheck,
  BookOpen,
  Users,
  Zap,
  Target,
  Bot,
  Mic,
  Video,
  FileText,
  Shield,
  PcCase
} from 'lucide-react'

interface Tool {
  id: string
  name: string
  description: string
  icon: React.ElementType
  color: string
  url: string
  features: string[]
}

const tools: Tool[] = [
  {
    id: 'n8n-generator',
    name: 'n8n Workflow Generator',
    description: 'Generatore automatico di workflow di automazione. Descrivi il processo e l\'AI crea il workflow n8n pronto all\'uso.',
    icon: Zap,
    color: 'brand-orange',
    url: '#',
    features: [
      'Prompt-to-Workflow',
      'Integrazione API',
      'Debug Automatico',
      'Template Library',
    ],
  },
  {
    id: 'contract-guardian',
    name: 'Contract Guardian',
    description: 'Analisi legale potenziata dall\'AI. Carica un contratto per evidenziare rischi, clausole nascoste e conformità.',
    icon: Shield,
    color: 'brand-green',
    url: '#',
    features: [
      'Analisi Rischi',
      'Conformità GDPR',
      'Sintesi Clausole',
      'Suggerimenti Modifiche',
    ],
  },
  {
    id: 'voice-cloning',
    name: 'Voice Cloning Studio',
    description: 'Clona la tua voce per creare contenuti audio in diverse lingue mantenendo il tuo timbro originale.',
    icon: Mic,
    color: 'brand-pink',
    url: '#',
    features: [
      'Clonazione Istantanea',
      'Multi-lingua',
      'Text-to-Speech',
      'Esportazione HQ',
    ],
  },
  {
    id: 'avatar-gen',
    name: 'Avatar Generator',
    description: 'Crea presentatori virtuali fotorealistici per i tuoi video aziendali e formativi.',
    icon: Video,
    color: 'brand-gray-dark',
    url: '#',
    features: [
      'Presentatori AI',
      'Lip-sync Perfetto',
      'Sfondi Personalizzati',
      'Output 4K',
    ],
  },
  {
    id: 'scrum-app',
    name: 'Scrum App',
    description: 'Gestione sprint, backlog e retrospettive. La tua board Agile per pianificare e tracciare il lavoro del team.',
    icon: LayoutDashboard,
    color: 'brand-orange',
    url: 'https://scrum-app-xi.vercel.app',
    features: [
      'Sprint Planning',
      'Backlog Management',
      'Daily Standup Tracking',
      'Retrospettive',
    ],
  },
  {
    id: 'iso9001-app',
    name: 'App Quality ISO 9001',
    description: 'Digital Twin delle procedure ISO 9001. Gestione documentale, processi e conformità in un\'unica piattaforma.',
    icon: ClipboardCheck,
    color: 'brand-green',
    url: 'https://app-quality-v2.vercel.app',
    features: [
      'Gestione Procedure',
      'Non Conformità',
      'Audit Trail',
      'Dashboard KPI',
    ],
  },
]

const comingSoon: { name: string; icon: React.ElementType; description: string }[] = [
  {
    name: 'Knowledge Base',
    icon: BookOpen,
    description: 'Documentazione condivisa del network',
  },
  {
    name: 'Team Directory',
    icon: Users,
    description: 'Chi fa cosa nelle aziende del network',
  },
  {
    name: 'Quick Actions',
    icon: Zap,
    description: 'Automazioni e integrazioni rapide',
  },
  {
    name: 'OKR Tracker',
    icon: Target,
    description: 'Obiettivi e risultati chiave',
  },
]

export default function ToolsPage() {
  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          STRUMENTI
        </h1>
        <p className="text-brand-gray-medium text-lg">
          Le app e gli strumenti digitali del network
        </p>
        <BrandDots className="mt-4" />
      </div>

      {/* Active Tools */}
      <h2 className="font-headings font-bold text-2xl text-brand-gray-dark mb-6 uppercase">
        App del Network
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {tools.map((tool) => {
          const Icon = tool.icon
          return (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <Card className="h-full transition-all group-hover:border-brand-orange/50">
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `var(--color-${tool.color.replace('brand-', '')})20` }}
                  >
                    <Icon
                      size={28}
                      style={{ color: `var(--color-${tool.color.replace('brand-', '')})` }}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-headings font-bold text-xl text-brand-gray-dark">
                        {tool.name}
                      </h3>
                      <ExternalLink
                        size={16}
                        className="text-brand-gray-medium group-hover:text-brand-orange transition-colors"
                      />
                    </div>
                    <p className="text-brand-gray-medium mb-4">
                      {tool.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tool.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-brand-gray-light text-brand-gray-medium text-sm rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-brand-gray-border">
                  <span
                    className="text-sm font-medium group-hover:underline"
                    style={{ color: `var(--color-${tool.color.replace('brand-', '')})` }}
                  >
                    Apri {tool.name} →
                  </span>
                </div>
              </Card>
            </a>
          )
        })}
      </div>

      {/* Coming Soon */}
      <h2 className="font-headings font-bold text-2xl text-brand-gray-dark mb-6 uppercase">
        Prossimamente
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {comingSoon.map((item) => {
          const Icon = item.icon
          return (
            <Card key={item.name} hover={false} className="opacity-60">
              <div className="text-center">
                <div className="w-12 h-12 bg-brand-gray-light rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon size={24} className="text-brand-gray-medium" />
                </div>
                <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-1">
                  {item.name}
                </h3>
                <p className="text-sm text-brand-gray-medium">
                  {item.description}
                </p>
                <span className="inline-block mt-3 px-3 py-1 bg-brand-gray-light text-brand-gray-medium text-xs rounded-full">
                  In arrivo
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Info Card */}
      <Card hover={false} className="mt-12 bg-gradient-to-br from-brand-orange/5 to-brand-green/5 border border-brand-orange/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Wrench className="text-brand-orange" size={24} />
          </div>
          <div>
            <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-2">
              Hai un'idea per un nuovo strumento?
            </h3>
            <p className="text-brand-gray-medium">
              Il network cresce grazie alle idee di tutti. Se hai un'idea per un nuovo strumento
              digitale che potrebbe essere utile, condividila nella sezione{' '}
              <a href="/dashboard/lab" className="text-brand-orange hover:underline font-medium">
                Lab AI
              </a>{' '}
              o parla con il team durante il prossimo incontro.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
