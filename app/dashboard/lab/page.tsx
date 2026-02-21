'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
  Beaker,
  Vote,
  Check,
  MessageSquare,
  Clock,
  Trophy,
  ChevronDown,
  ChevronUp,
  Send
} from 'lucide-react'

interface Proposal {
  id: string
  title: string
  icon: string
  description: string
  example: string
  votes: string[]
  comments: { id: string; authorName: string; content: string; createdAt: string }[]
  order: number
}

// Initial proposals from seed data
const initialProposals: Proposal[] = [
  {
    id: 'proposal-001',
    title: 'Web Scraper Intelligente',
    icon: '🌐',
    description: 'Automazione estrazione dati da siti web. Costruisci un agente che naviga siti web, estrae listini prezzi, cataloghi competitor o dati pubblici. Zero copia-incolla manuale.',
    example: 'Scaricare automaticamente listini fornitori ogni settimana',
    votes: [],
    comments: [],
    order: 1,
  },
  {
    id: 'proposal-002',
    title: 'Workflow Automatici con n8n',
    icon: '⚡',
    description: 'Orchestrazione processi senza codice. Crea flussi che collegano le tue app: quando succede X, fai Y. Email → Slack → Database → Report, tutto automatico.',
    example: 'Nuovo lead in form → notifica commerciale → crea record CRM',
    votes: [],
    comments: [],
    order: 2,
  },
  {
    id: 'proposal-003',
    title: 'Chatbot Knowledge Base Prodotti',
    icon: '💬',
    description: 'Assistente conversazionale sui tuoi prodotti. Carica manuali, schede tecniche, FAQ. L\'AI risponde alle domande di clienti o colleghi come un esperto.',
    example: '"Qual è la portata massima del modello X?" → risposta istantanea',
    votes: [],
    comments: [],
    order: 3,
  },
  {
    id: 'proposal-004',
    title: 'Generazione Report Automatica',
    icon: '📊',
    description: 'Da dati grezzi a report formattati. Collega un database o Excel, descrivi cosa vuoi, ottieni report pronti in PDF o slide.',
    example: 'Report settimanale vendite generato ogni lunedì alle 8:00',
    votes: [],
    comments: [],
    order: 4,
  },
  {
    id: 'proposal-005',
    title: 'Estrazione Intelligente da Documenti',
    icon: '📄',
    description: 'PDF, contratti, fatture → dati strutturati. L\'AI legge documenti, estrae le informazioni chiave e le organizza in tabelle o database.',
    example: 'Estrarre automaticamente importi e date da fatture fornitori',
    votes: [],
    comments: [],
    order: 5,
  },
  {
    id: 'proposal-006',
    title: 'Automazione Email e Comunicazioni',
    icon: '✉️',
    description: 'Risposte intelligenti e follow-up automatici. Bozze di risposta generate dall\'AI, follow-up programmati, categorizzazione automatica.',
    example: 'Risposta automatica a richieste preventivo con template personalizzato',
    votes: [],
    comments: [],
    order: 6,
  },
  {
    id: 'proposal-007',
    title: 'Dashboard KPI Real-time',
    icon: '📈',
    description: 'Cruscotto dati sempre aggiornato. Collega le tue fonti dati, l\'AI genera visualizzazioni e alert quando qualcosa esce dai parametri.',
    example: 'Dashboard produzione con alert se efficienza scende sotto 85%',
    votes: [],
    comments: [],
    order: 7,
  },
  {
    id: 'proposal-008',
    title: 'Trascrizione e Riassunto Riunioni',
    icon: '🎙️',
    description: 'Da audio a verbale strutturato. Registra la riunione, l\'AI trascrive, estrae action items e genera il verbale.',
    example: 'Riunione commerciale → verbale con decisioni e responsabili',
    votes: [],
    comments: [],
    order: 8,
  },
  {
    id: 'proposal-009',
    title: 'Analisi Competitor Automatica',
    icon: '🔍',
    description: 'Monitoraggio mercato senza sforzo. L\'AI monitora siti competitor, news di settore, social e ti avvisa delle novità rilevanti.',
    example: 'Alert quando un competitor lancia un nuovo prodotto',
    votes: [],
    comments: [],
    order: 9,
  },
  {
    id: 'proposal-010',
    title: 'Assistente Procedure ISO/Qualità',
    icon: '🏭',
    description: 'Genera e aggiorna documentazione di sistema. Descrivi un processo, l\'AI genera la procedura in formato ISO. Integrato con il Digital Twin.',
    example: '"Ho un nuovo processo di collaudo" → procedura PO-XXX generata',
    votes: [],
    comments: [],
    order: 10,
  },
]

const MAX_VOTES = 3
const VOTING_DEADLINE = new Date('2026-02-15T23:59:59Z')

export default function LabAIPage() {
  const { user } = useAuth()
  const [proposals, setProposals] = useState<Proposal[]>(initialProposals)
  const [expandedProposal, setExpandedProposal] = useState<string | null>(null)
  const [newComment, setNewComment] = useState('')

  const userVotes = proposals.filter(p => p.votes.includes(user?.uid || '')).map(p => p.id)
  const remainingVotes = MAX_VOTES - userVotes.length

  const handleVote = (proposalId: string) => {
    if (!user) return

    setProposals(prev => prev.map(p => {
      if (p.id === proposalId) {
        if (p.votes.includes(user.uid)) {
          // Remove vote
          return { ...p, votes: p.votes.filter(v => v !== user.uid) }
        } else if (remainingVotes > 0) {
          // Add vote
          return { ...p, votes: [...p.votes, user.uid] }
        }
      }
      return p
    }))
  }

  const handleComment = (proposalId: string) => {
    if (!user || !newComment.trim()) return

    setProposals(prev => prev.map(p => {
      if (p.id === proposalId) {
        return {
          ...p,
          comments: [
            ...p.comments,
            {
              id: Date.now().toString(),
              authorName: user.name,
              content: newComment.trim(),
              createdAt: new Date().toISOString(),
            }
          ]
        }
      }
      return p
    }))
    setNewComment('')
  }

  const sortedProposals = [...proposals].sort((a, b) => b.votes.length - a.votes.length)

  const daysUntilDeadline = Math.ceil((VOTING_DEADLINE.getTime() - Date.now()) / (1000 * 60 * 60 * 24))

  const [aiPrompt, setAiPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showAiInput, setShowAiInput] = useState(false)

  const handleGenerateProposal = async () => {
    if (!aiPrompt.trim()) return
    setIsGenerating(true)

    try {
      const response = await fetch('/api/generate-proposal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      })

      if (!response.ok) throw new Error('Failed to generate')

      const data = await response.json()

      // Create new proposal from AI data
      const newProposal: Proposal = {
        id: `proposal-${Date.now()}`,
        title: data.title,
        icon: data.icon,
        description: data.description,
        example: data.example,
        votes: [user?.uid || ''], // Auto-vote for own idea
        comments: [],
        order: 0, // Put at top
      }

      setProposals(prev => [newProposal, ...prev])
      setAiPrompt('')
      setShowAiInput(false)
    } catch (error) {
      console.error('Error generating proposal:', error)
      alert('Impossibile generare la proposta. Riprova più tardi.')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 relative">
        <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2">
          AI PROCESS DESIGN LAB
        </h1>
        <p className="text-brand-gray-medium text-lg max-w-2xl">
          Vota le sperimentazioni che ti interessano di più o <span className="text-brand-orange font-bold cursor-pointer hover:underline" onClick={() => setShowAiInput(!showAiInput)}>proponine una nuova con l'AI ✨</span>.
        </p>
        <BrandDots className="mt-4 !justify-start" />

        {/* Quick Add Button absolute position on desktop */}
        <div className="hidden lg:block absolute top-0 right-0">
          <Button
            variant="secondary"
            className="!border-brand-orange !text-brand-orange hover:!bg-brand-orange hover:!text-white"
            onClick={() => setShowAiInput(!showAiInput)}
          >
            {showAiInput ? 'Chiudi' : '✨ Nuova Idea con AI'}
          </Button>
        </div>
      </div>

      {/* AI Generator Section */}
      {showAiInput && (
        <div className="mb-10 bg-gradient-to-br from-brand-orange/10 to-brand-pink/5 rounded-2xl p-6 border border-brand-orange/20 animate-in fade-in slide-in-from-top-4 duration-300">
          <h3 className="font-headings text-2xl font-bold text-brand-gray-dark mb-2 flex items-center gap-2">
            <span className="text-3xl">✨</span> Generatore di Proposte AI
          </h3>
          <p className="text-brand-gray-medium mb-4">
            Descrivi brevemente la tua idea (es. "voglio automatizzare le fatture fornitori"). Gemini creerà una scheda strutturata per te.
          </p>

          <div className="flex gap-4">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Es: Vorrei un chatbot per il customer service che risponda alle email..."
              className="flex-1 px-4 py-3 rounded-xl border border-brand-orange/30 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent bg-white shadow-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleGenerateProposal()}
            />
            <Button
              onClick={handleGenerateProposal}
              loading={isGenerating}
              disabled={!aiPrompt.trim()}
              className="shadow-lg"
            >
              Genera Scheda
            </Button>
          </div>
        </div>
      )}

      {/* Voting Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card hover={false} className="bg-gradient-to-br from-brand-orange/5 to-brand-orange/10 border border-brand-orange/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center">
              <Vote className="text-brand-orange" size={24} />
            </div>
            <div>
              <p className="text-sm text-brand-gray-medium">I tuoi voti</p>
              <p className="font-headings font-bold text-2xl text-brand-gray-dark">
                {userVotes.length}/{MAX_VOTES}
              </p>
            </div>
          </div>
        </Card>

        <Card hover={false} className="bg-gradient-to-br from-brand-pink/5 to-brand-pink/10 border border-brand-pink/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-pink/20 rounded-xl flex items-center justify-center">
              <Clock className="text-brand-pink" size={24} />
            </div>
            <div>
              <p className="text-sm text-brand-gray-medium">Tempo rimasto</p>
              <p className="font-headings font-bold text-2xl text-brand-gray-dark">
                {daysUntilDeadline} giorni
              </p>
            </div>
          </div>
        </Card>

        <Card hover={false} className="bg-gradient-to-br from-brand-green/5 to-brand-green/10 border border-brand-green/20">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-brand-green/20 rounded-xl flex items-center justify-center">
              <Beaker className="text-brand-green" size={24} />
            </div>
            <div>
              <p className="text-sm text-brand-gray-medium">Proposte</p>
              <p className="font-headings font-bold text-2xl text-brand-gray-dark">
                {proposals.length}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Voting Instructions */}
      {remainingVotes > 0 && (
        <Card hover={false} className="mb-8 bg-brand-orange/5 border border-brand-orange/20">
          <div className="flex items-center gap-3">
            <Vote className="text-brand-orange flex-shrink-0" size={24} />
            <p className="text-brand-gray-dark">
              <strong>Hai ancora {remainingVotes} {remainingVotes === 1 ? 'voto' : 'voti'}</strong> da esprimere.
              Clicca sui progetti che ti interessano di più!
            </p>
          </div>
        </Card>
      )}

      {/* Proposals List */}
      <div className="space-y-4">
        {sortedProposals.map((proposal, index) => {
          const hasVoted = userVotes.includes(proposal.id)
          const isExpanded = expandedProposal === proposal.id
          const isTop3 = index < 3

          return (
            <Card
              key={proposal.id}
              hover={false}
              className={`transition-all ${hasVoted ? 'ring-2 ring-brand-orange bg-brand-orange/5' : ''
                } ${isTop3 ? 'border-l-4 border-l-brand-green' : ''}`}
            >
              <div className="flex items-start gap-4">
                {/* Rank */}
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-headings font-bold ${isTop3 ? 'bg-brand-green text-white' : 'bg-brand-gray-light text-brand-gray-medium'
                  }`}>
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 bg-brand-gray-light rounded-xl flex items-center justify-center flex-shrink-0 text-2xl">
                  {proposal.icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-headings font-bold text-xl text-brand-gray-dark mb-1">
                        {proposal.title}
                      </h3>
                      <p className="text-brand-gray-medium text-sm mb-2">
                        {proposal.description}
                      </p>
                      <p className="text-brand-orange text-sm italic">
                        Esempio: {proposal.example}
                      </p>
                    </div>

                    {/* Vote Button */}
                    <button
                      onClick={() => handleVote(proposal.id)}
                      disabled={!hasVoted && remainingVotes === 0}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all flex-shrink-0 ${hasVoted
                        ? 'bg-brand-orange text-white'
                        : remainingVotes > 0
                          ? 'bg-brand-gray-light text-brand-gray-medium hover:bg-brand-orange/20 hover:text-brand-orange'
                          : 'bg-brand-gray-light text-brand-gray-border cursor-not-allowed'
                        }`}
                    >
                      {hasVoted ? <Check size={18} /> : <Vote size={18} />}
                      <span>{proposal.votes.length}</span>
                    </button>
                  </div>

                  {/* Expand/Collapse Comments */}
                  <button
                    onClick={() => setExpandedProposal(isExpanded ? null : proposal.id)}
                    className="flex items-center gap-1 mt-3 text-sm text-brand-gray-medium hover:text-brand-orange transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>{proposal.comments.length} commenti</span>
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>

                  {/* Comments Section */}
                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-brand-gray-border">
                      {/* Existing Comments */}
                      {proposal.comments.length > 0 && (
                        <div className="space-y-3 mb-4">
                          {proposal.comments.map((comment) => (
                            <div key={comment.id} className="bg-brand-gray-light p-3 rounded-lg">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold text-sm text-brand-gray-dark">
                                  {comment.authorName}
                                </span>
                                <span className="text-xs text-brand-gray-medium">
                                  {new Date(comment.createdAt).toLocaleDateString('it-IT')}
                                </span>
                              </div>
                              <p className="text-sm text-brand-gray-medium">{comment.content}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Add Comment */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="Aggiungi un commento..."
                          className="flex-1 px-3 py-2 border border-brand-gray-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleComment(proposal.id)
                            }
                          }}
                        />
                        <button
                          onClick={() => handleComment(proposal.id)}
                          disabled={!newComment.trim()}
                          className="p-2 bg-brand-orange text-white rounded-lg hover:bg-brand-orange/90 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <Send size={18} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Top 3 Badge */}
              {isTop3 && (
                <div className="mt-4 pt-4 border-t border-brand-gray-border flex items-center gap-2 text-brand-green">
                  <Trophy size={16} />
                  <span className="text-sm font-medium">
                    {index === 0 ? '1° posto' : index === 1 ? '2° posto' : '3° posto'} - Progetto candidato per il Lab
                  </span>
                </div>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
