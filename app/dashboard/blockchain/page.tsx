'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import { Tooltip } from '@/components/ui/Tooltip'
import {
  Shield,
  TrendingUp,
  FileText,
  CheckCircle,
  Clock,
  Lock,
  Wallet,
  ArrowRight,
  Zap,
  BookOpen,
  Users
} from 'lucide-react'

interface PricingTier {
  fase: number
  quote: number
  prezzo: number
  totale: number
  status: 'sold-out' | 'in-esaurimento' | 'disponibile'
  badge: string
  badgeColor: string
}

const TOTAL_SUPPLY = 300 // Quote totali nel sistema
const DIVIDEND_PERCENTAGE = 0.20 // 20% degli incassi va ai dividendi

const tiers: PricingTier[] = [
  {
    fase: 1,
    quote: 100,
    prezzo: 3500,
    totale: 350000,
    status: 'sold-out',
    badge: 'SOLD OUT',
    badgeColor: 'bg-brand-pink/20 text-brand-pink border-brand-pink/30'
  },
  {
    fase: 2,
    quote: 100,
    prezzo: 5000,
    totale: 500000,
    status: 'in-esaurimento',
    badge: 'IN ESAURIMENTO',
    badgeColor: 'bg-brand-orange/20 text-brand-orange border-brand-orange/30'
  },
  {
    fase: 3,
    quote: 100,
    prezzo: 7500,
    totale: 750000,
    status: 'disponibile',
    badge: 'DISPONIBILE',
    badgeColor: 'bg-brand-green/20 text-brand-green border-brand-green/30'
  }
]

const mockLedger = [
  {
    data: '15 Gen 2026',
    evento: 'Consulenza Strategica SACMI',
    importo: '€ 25.000',
    distribuzione: '€ 5.000',
    stato: 'Completato'
  },
  {
    data: '10 Gen 2026',
    evento: 'Formazione Agile LMA',
    importo: '€ 15.000',
    distribuzione: '€ 3.000',
    stato: 'Completato'
  },
  {
    data: '05 Gen 2026',
    evento: 'Workshop Hoshin Kanri ATA',
    importo: '€ 12.500',
    distribuzione: '€ 2.500',
    stato: 'Completato'
  },
  {
    data: '28 Dic 2025',
    evento: 'Consulenza ISO 9001 Reale Mutua',
    importo: '€ 18.000',
    distribuzione: '€ 3.600',
    stato: 'Completato'
  }
]

export default function BlockchainPage() {
  const { user } = useAuth()
  const [incassoTotale, setIncassoTotale] = useState(500000) // Default 500k
  const [showLiquidityModal, setShowLiquidityModal] = useState(false)
  const [quoteToSell, setQuoteToSell] = useState(1)

  // Calcoli per il simulatore rendita
  const poolDividendi = incassoTotale * DIVIDEND_PERCENTAGE
  const renditaPerQuota = poolDividendi / TOTAL_SUPPLY
  const renditaPer3Quote = renditaPerQuota * 3

  // Calcoli per la Piscina di Scambio (5% degli incassi)
  const LIQUIDITY_PERCENTAGE = 0.05
  const piscinaScambio = incassoTotale * LIQUIDITY_PERCENTAGE
  const valoreRiscattoPerQuota = piscinaScambio / TOTAL_SUPPLY
  const valoreRiscattoTotale = valoreRiscattoPerQuota * quoteToSell
  const rapportoSicurezza = ((piscinaScambio / (tiers.reduce((acc, t) => acc + t.totale, 0))) * 100).toFixed(1)

  const formatEuro = (amount: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-brand-gray-light">
      <div className="p-6 lg:p-8">
        {/* Hero Section */}
        <div className="mb-12 bg-brand-gray-dark rounded-card p-12 text-center">
          <div className="inline-flex items-center gap-2 bg-brand-orange/20 border border-brand-orange/40 rounded-full px-6 py-2 mb-6">
            <Shield className="text-brand-orange" size={20} />
            <span className="text-brand-orange font-headings font-bold uppercase tracking-widest text-sm">
              Blockchain
            </span>
          </div>

          <h1 className="font-headings text-5xl lg:text-6xl font-bold text-white mb-4 uppercase">
            METAHODOS BLOCKCHAIN
          </h1>
          <p className="text-2xl text-white font-headings mb-4 uppercase">
            L'Evoluzione del Network
          </p>
          <BrandDots className="justify-center mb-8" size="lg" />

          {/* My Wallet Section (Mock) */}
          <div className="max-w-4xl mx-auto mb-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 text-left">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-headings font-bold text-xl uppercase flex items-center gap-2">
                <Wallet className="text-brand-orange" size={24} />
                Il Tuo Wallet
              </h3>
              <span className="px-3 py-1 bg-brand-green/20 text-brand-green border border-brand-green/30 rounded-full text-xs font-bold uppercase">
                Verificato
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Token Balance */}
              <div className="bg-brand-gray-dark/50 p-4 rounded-lg border border-white/10">
                <span className="text-brand-gray-medium text-sm block mb-1">Quote Possedute</span>
                <span className="text-3xl font-headings font-bold text-white">3</span>
                <span className="text-xs text-brand-orange block mt-1">Fase 1 Founder</span>
              </div>

              {/* Dividends */}
              <div className="bg-brand-gray-dark/50 p-4 rounded-lg border border-white/10">
                <span className="text-brand-gray-medium text-sm block mb-1">Dividendi Maturati</span>
                <span className="text-3xl font-headings font-bold text-brand-green">€ 450,00</span>
                <span className="text-xs text-brand-gray-medium block mt-1">Disponibili per prelievo</span>
              </div>

              {/* Badges */}
              <div className="bg-brand-gray-dark/50 p-4 rounded-lg border border-white/10">
                <span className="text-brand-gray-medium text-sm block mb-1">NFT Badges</span>
                <div className="flex gap-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-brand-orange/20 border border-brand-orange text-brand-orange flex items-center justify-center text-xs font-bold" title="Pioniere Fase 1">P1</div>
                  <div className="w-8 h-8 rounded-full bg-brand-pink/20 border border-brand-pink text-brand-pink flex items-center justify-center text-xs font-bold" title="Early Adopter">EA</div>
                  <div className="w-8 h-8 rounded-full bg-brand-green/20 border border-brand-green text-brand-green flex items-center justify-center text-xs font-bold" title="Verified Investor">VI</div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <p className="text-xl text-white font-body leading-relaxed mb-6">
              Un paradigma di business basato sulla <strong className="text-brand-orange">trasparenza totale</strong>.
              Il sistema è gestito da un{' '}
              <span className="inline-flex items-center gap-1">
                <strong className="text-brand-orange">Notaio Automatico</strong>
                <Tooltip content="Smart Contract che esegue automaticamente la distribuzione degli utili senza possibilità di manipolazione. Funziona 24/7, è immutabile e verificabile da tutti i Pionieri in tempo reale." />
              </span>
              {' '}(Smart Contract) che garantisce la distribuzione degli utili in modo indistruttibile e verificabile.
            </p>
            <div className="inline-flex items-center gap-3 bg-brand-orange px-8 py-4 rounded-pill shadow-button">
              <Lock className="text-white" size={24} />
              <span className="text-white font-headings font-bold text-lg inline-flex items-center gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1">
                  Libro Mastro Indistruttibile
                  <Tooltip content="Registro pubblico e immutabile di tutte le transazioni. Una volta registrate, le operazioni non possono essere modificate o cancellate da nessuno, garantendo trasparenza totale." />
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  Distribuzione Automatica
                  <Tooltip content="Il 20% di ogni incasso viene automaticamente diviso tra tutti i possessori di quote in modo proporzionale, senza intervento umano." />
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  Zero Fiducia Richiesta
                  <Tooltip content="Non devi fidarti di nessuno: il codice dello Smart Contract è pubblico e verificabile. La matematica garantisce la correttezza, non le persone." />
                </span>
              </span>
            </div>
          </div>
        </div>

        {/* Pricing Tiers */}
        <div className="mb-16">
          <h2 className="font-headings text-4xl font-bold text-brand-gray-dark text-center mb-3 uppercase">
            Le 3 Fasi dei Pionieri
          </h2>
          <p className="text-center text-brand-gray-medium mb-10 text-body font-body">
            Accesso esclusivo al network blockchain con rendita automatica
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {tiers.map((tier) => (
              <div
                key={tier.fase}
                className={`relative bg-white border-2 rounded-card p-8 transition-all duration-300 ${tier.fase === 2
                    ? 'border-brand-orange shadow-2xl shadow-brand-orange/20 transform scale-105'
                    : 'border-brand-gray-border shadow-card hover:shadow-xl'
                  }`}
              >
                {/* Badge Status */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-headings font-bold uppercase tracking-wider border mb-6 ${tier.badgeColor}`}>
                  {tier.status === 'sold-out' && <Lock size={14} />}
                  {tier.status === 'in-esaurimento' && <Zap size={14} />}
                  {tier.status === 'disponibile' && <CheckCircle size={14} />}
                  {tier.badge}
                </div>

                {/* Fase Number */}
                <div className="text-6xl font-headings font-bold text-brand-gray-light mb-2">
                  {tier.fase}
                </div>
                <h3 className="font-headings text-2xl font-bold text-brand-gray-dark mb-6 uppercase">
                  Fase {tier.fase}
                </h3>

                {/* Pricing */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-5xl font-headings font-bold text-brand-orange">
                      {formatEuro(tier.prezzo)}
                    </span>
                    <span className="text-brand-gray-medium text-lg font-body">/quota</span>
                  </div>
                  <p className="text-brand-gray-medium text-sm font-body">
                    {tier.quote} quote disponibili • {formatEuro(tier.totale)} totale
                  </p>
                </div>

                {/* Features */}
                <div className="space-y-3 mb-8 border-t border-brand-gray-border pt-6">
                  <div className="flex items-center gap-2 text-brand-gray-dark">
                    <CheckCircle size={18} className="text-brand-green flex-shrink-0" />
                    <span className="text-sm font-body inline-flex items-center gap-1">
                      Relazione Societaria permanente
                      <Tooltip content="Diventi parte permanente del network Metahodos con diritti di rendita. Non è un semplice abbonamento: è una posizione proprietaria che genera reddito passivo a vita." position="top" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray-dark">
                    <CheckCircle size={18} className="text-brand-green flex-shrink-0" />
                    <span className="text-sm font-body inline-flex items-center gap-1">
                      Rendita automatica dal 20%
                      <Tooltip content="Ogni incasso Metahodos viene diviso: 80% all'azienda, 20% distribuito automaticamente tra tutti i Pionieri in base alle quote possedute. Nessuna decisione umana, solo matematica." position="top" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray-dark">
                    <CheckCircle size={18} className="text-brand-green flex-shrink-0" />
                    <span className="text-sm font-body inline-flex items-center gap-1">
                      Nuovo Conto Corrente (Wallet)
                      <Tooltip content="Il tuo wallet blockchain personale dove ricevi istantaneamente le rendite. Hai il controllo totale: solo tu puoi prelevare i fondi, nessun altro può accedervi." position="top" />
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-brand-gray-dark">
                    <CheckCircle size={18} className="text-brand-green flex-shrink-0" />
                    <span className="text-sm font-body inline-flex items-center gap-1">
                      Notaio Automatico incluso
                      <Tooltip content="Lo Smart Contract che garantisce l'esecuzione automatica delle distribuzioni. Funziona 24/7, è trasparente e immutabile. Una volta attivato, nessuno può fermarlo." position="top" />
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <Button
                  className={`w-full font-headings uppercase ${tier.status === 'sold-out'
                      ? 'opacity-50 cursor-not-allowed bg-brand-gray-medium'
                      : 'bg-brand-orange hover:bg-[#FDB175] shadow-button hover:shadow-button-hover'
                    }`}
                  disabled={tier.status === 'sold-out'}
                >
                  {tier.status === 'sold-out' ? 'Esaurito' : 'Diventa Pioniere'}
                  {tier.status !== 'sold-out' && <ArrowRight size={18} className="ml-2" />}
                </Button>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-brand-gray-medium text-sm font-body inline-flex items-center gap-1 flex-wrap justify-center">
              <span className="inline-flex items-center gap-1">
                Supply totale: <strong className="text-brand-gray-dark">{TOTAL_SUPPLY} quote</strong>
                <Tooltip content="Numero massimo di quote che esisteranno mai. Non verranno create nuove quote: questo garantisce che il valore di ogni singola quota aumenti con la crescita di Metahodos. Scarsità = valore." position="top" />
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1">
                Distribuzione automatica: <strong className="text-brand-orange">20%</strong> degli incassi
                <Tooltip content="Percentuale fissa e immutabile. Per ogni €100 incassati da Metahodos, €20 vanno automaticamente nel Pool Dividendi distribuito ai Pionieri. Gli altri €80 finanziano le operazioni aziendali." position="top" />
              </span>
            </p>
          </div>
        </div>

        {/* Simulatore Rendita */}
        <div className="mb-16 max-w-5xl mx-auto">
          <div className="bg-white border-2 border-brand-orange rounded-card p-8 shadow-card">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brand-orange/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="text-brand-orange" size={24} />
              </div>
              <div>
                <h2 className="font-headings text-3xl font-bold text-brand-gray-dark uppercase">
                  Simulatore di Rendita
                </h2>
                <p className="text-brand-gray-medium font-body">Calcola la tua rendita in tempo reale</p>
              </div>
            </div>

            {/* Slider */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <label className="text-brand-gray-dark font-body font-medium">Incasso Totale Metahodos</label>
                <span className="text-3xl font-headings font-bold text-brand-orange">
                  {formatEuro(incassoTotale)}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1000000"
                step="10000"
                value={incassoTotale}
                onChange={(e) => setIncassoTotale(Number(e.target.value))}
                className="w-full h-3 bg-brand-gray-light rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #F89F5A 0%, #F89F5A ${(incassoTotale / 1000000) * 100}%, #F5F5F5 ${(incassoTotale / 1000000) * 100}%, #F5F5F5 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-brand-gray-medium font-body mt-2">
                <span>€0</span>
                <span>€500.000</span>
                <span>€1.000.000</span>
              </div>
            </div>

            {/* Ripartizione Incasso */}
            <div className="bg-brand-gray-light rounded-card p-4 mb-6">
              <h3 className="font-headings text-sm font-bold text-brand-gray-dark uppercase mb-3">
                Ripartizione Automatica dell'Incasso
              </h3>
              <div className="grid grid-cols-3 gap-2 text-center text-xs font-body">
                <div>
                  <div className="text-brand-orange font-bold">20%</div>
                  <div className="text-brand-gray-medium">Dividendi</div>
                </div>
                <div>
                  <div className="text-brand-green font-bold">5%</div>
                  <div className="text-brand-gray-medium">Piscina</div>
                </div>
                <div>
                  <div className="text-brand-gray-dark font-bold">75%</div>
                  <div className="text-brand-gray-medium">Operazioni</div>
                </div>
              </div>
            </div>

            {/* Calcoli */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-brand-orange/10 border border-brand-orange/30 rounded-card p-6">
                <div className="text-brand-orange text-sm mb-2 flex items-center gap-2 font-body">
                  <Shield size={16} />
                  <span className="inline-flex items-center gap-1">
                    Pool Dividendi (20%)
                    <Tooltip content="Il 20% di ogni incasso Metahodos viene automaticamente accantonato in questo pool e distribuito tra tutti i Pionieri. Formula: Incasso × 0.20" position="top" />
                  </span>
                </div>
                <div className="text-3xl font-headings font-bold text-brand-gray-dark">
                  {formatEuro(poolDividendi)}
                </div>
              </div>

              <div className="bg-brand-green/10 border border-brand-green/30 rounded-card p-6">
                <div className="text-brand-green text-sm mb-2 flex items-center gap-2 font-body">
                  <Wallet size={16} />
                  <span className="inline-flex items-center gap-1">
                    Rendita per 1 Quota
                    <Tooltip content="Quanto ricevi per ogni singola quota posseduta. Questo importo viene calcolato dividendo il Pool Dividendi per le 300 quote totali. Formula: Pool ÷ 300" position="top" />
                  </span>
                </div>
                <div className="text-3xl font-headings font-bold text-brand-gray-dark">
                  {formatEuro(renditaPerQuota)}
                </div>
                <div className="text-xs text-brand-gray-medium font-body mt-1">
                  Su {TOTAL_SUPPLY} quote totali
                </div>
              </div>

              <div className="bg-brand-pink/10 border border-brand-pink/30 rounded-card p-6">
                <div className="text-brand-pink text-sm mb-2 flex items-center gap-2 font-body">
                  <TrendingUp size={16} />
                  <span className="inline-flex items-center gap-1">
                    Rendita per 3 Quote
                    <Tooltip content="Esempio pratico: possedendo 3 quote, riceverai 3 volte la rendita di una singola quota. La maggior parte dei Pionieri inizia con 1-3 quote." position="top" />
                  </span>
                </div>
                <div className="text-3xl font-headings font-bold text-brand-gray-dark">
                  {formatEuro(renditaPer3Quote)}
                </div>
                <div className="text-xs text-brand-gray-medium font-body mt-1">
                  Investimento tipico Pioniere
                </div>
              </div>
            </div>

            <div className="bg-brand-gray-light border border-brand-gray-border rounded-card p-4">
              <p className="text-brand-gray-dark text-sm font-body">
                <strong className="text-brand-gray-dark">Come funziona:</strong> Il Notaio Automatico distribuisce
                il 20% di ogni incasso Metahodos tra tutti i possessori di quote, in modo proporzionale.
                La distribuzione è <strong className="text-brand-orange">istantanea e automatica</strong> sul
                tuo Nuovo Conto Corrente.
              </p>
            </div>
          </div>
        </div>

        {/* Piscina di Scambio Automatizzata */}
        <div className="mb-16 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-brand-green/10 to-brand-green/5 border-2 border-brand-green/30 rounded-card p-8 lg:p-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brand-green/20 rounded-card flex items-center justify-center">
                <Wallet className="text-brand-green" size={24} />
              </div>
              <div>
                <h2 className="font-headings text-3xl lg:text-4xl font-bold text-brand-gray-dark uppercase">
                  Liquidità Garantita: La Piscina di Scambio
                </h2>
                <p className="text-brand-gray-medium font-body">Esci quando vuoi, senza cercare compratori</p>
              </div>
            </div>

            <BrandDots className="mb-8" size="sm" />

            <p className="text-brand-gray-dark font-body text-lg leading-relaxed mb-8">
              Non restare mai bloccato. Il Metahodos Protocol accantona automaticamente una parte di ogni
              <strong className="text-brand-green"> incasso</strong> in un fondo di riserva gestito dal{' '}
              <strong className="text-brand-green">Notaio Automatico</strong>. Se decidi di uscire, il sistema
              ricompra la tua <strong className="text-brand-green">relazione societaria</strong> istantaneamente,
              garantendo che il tuo capitale sia sempre disponibile.
            </p>

            {/* Grid Informativa */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Saldo Piscina */}
              <div className="bg-white border-2 border-brand-green/40 rounded-card p-6 relative overflow-hidden">
                {/* Animazione di crescita */}
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-green/20">
                  <div
                    className="h-full bg-brand-green animate-pulse"
                    style={{ width: '75%' }}
                  />
                </div>

                <div className="text-brand-green text-sm mb-2 flex items-center gap-2 font-body font-semibold">
                  <TrendingUp size={16} />
                  <span className="inline-flex items-center gap-1">
                    Saldo Piscina (5%)
                    <Tooltip content="Il 5% di ogni incasso Metahodos viene automaticamente versato in questo fondo di riserva. Questo garantisce che ci sia sempre liquidità disponibile per riacquistare quote dai Pionieri che vogliono uscire." position="top" />
                  </span>
                </div>
                <div className="text-4xl font-headings font-bold text-brand-gray-dark mb-2">
                  {formatEuro(piscinaScambio)}
                </div>
                <div className="text-xs text-brand-gray-medium font-body">
                  In continua crescita (+{formatEuro(incassoTotale * LIQUIDITY_PERCENTAGE)} con questo incasso)
                </div>
              </div>

              {/* Valore Riscatto */}
              <div className="bg-white border-2 border-brand-orange/40 rounded-card p-6">
                <div className="text-brand-orange text-sm mb-2 flex items-center gap-2 font-body font-semibold">
                  <Shield size={16} />
                  <span className="inline-flex items-center gap-1">
                    Valore Riscatto per Quota
                    <Tooltip content="Quanto ricevi se decidi di vendere una quota al sistema. Calcolato come: Saldo Piscina ÷ 300. Questo è il valore minimo garantito di riacquisto." position="top" />
                  </span>
                </div>
                <div className="text-4xl font-headings font-bold text-brand-gray-dark mb-2">
                  {formatEuro(valoreRiscattoPerQuota)}
                </div>
                <div className="text-xs text-brand-gray-medium font-body">
                  Liquidità immediata garantita
                </div>
              </div>

              {/* Rapporto Sicurezza */}
              <div className="bg-white border-2 border-brand-pink/40 rounded-card p-6">
                <div className="text-brand-pink text-sm mb-2 flex items-center gap-2 font-body font-semibold">
                  <Lock size={16} />
                  <span className="inline-flex items-center gap-1">
                    Rapporto di Sicurezza
                    <Tooltip content="Percentuale del capitale totale raccolto che è disponibile come liquidità nella Piscina. Più alto è, più sicura è l'uscita per tutti i Pionieri." position="top" />
                  </span>
                </div>
                <div className="text-4xl font-headings font-bold text-brand-gray-dark mb-2">
                  {rapportoSicurezza}%
                </div>
                <div className="text-xs text-brand-gray-medium font-body">
                  Del capitale in liquidità
                </div>
              </div>
            </div>

            {/* Grafico di Stabilità Simulato */}
            <div className="bg-white rounded-card p-6 mb-6">
              <h3 className="font-headings text-lg font-bold text-brand-gray-dark uppercase mb-4">
                Grafico di Stabilità
              </h3>
              <div className="flex items-end gap-2 h-32">
                {[40, 50, 55, 60, 70, 75, 85, 90, 95, 100].map((height, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full bg-gradient-to-t from-brand-green to-brand-green/50 rounded-t transition-all"
                      style={{ height: `${height}%` }}
                    />
                    {i % 3 === 0 && (
                      <span className="text-xs text-brand-gray-medium font-body">
                        {i === 0 ? 'Gen' : i === 3 ? 'Apr' : i === 6 ? 'Lug' : 'Ott'}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-sm text-brand-gray-medium font-body text-center mt-4">
                Crescita costante del fondo di riserva garantisce liquidità crescente
              </p>
            </div>

            {/* CTA Simulazione */}
            <div className="bg-brand-green/10 border border-brand-green/30 rounded-card p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-headings font-bold text-brand-gray-dark uppercase mb-1">
                    Simula un Disinvestimento
                  </h4>
                  <p className="text-sm text-brand-gray-medium font-body">
                    Scopri quanto riceveresti vendendo le tue quote al sistema
                  </p>
                </div>
                <Button
                  className="bg-brand-green hover:bg-brand-green/80 shadow-button"
                  onClick={() => setShowLiquidityModal(true)}
                >
                  <Wallet size={18} className="mr-2" />
                  Calcola Valore di Uscita
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Liquidità */}
        {showLiquidityModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-card p-8 max-w-2xl w-full shadow-2xl">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-headings text-2xl font-bold text-brand-gray-dark uppercase">
                  Simulatore di Disinvestimento
                </h3>
                <button
                  onClick={() => setShowLiquidityModal(false)}
                  className="text-brand-gray-medium hover:text-brand-gray-dark transition-colors"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>

              <div className="bg-brand-gray-light rounded-card p-6 mb-6">
                <label className="text-brand-gray-dark font-body font-medium mb-3 block">
                  Quante quote vuoi vendere al sistema?
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={quoteToSell}
                  onChange={(e) => setQuoteToSell(Number(e.target.value))}
                  className="w-full h-3 bg-brand-gray-light rounded-lg appearance-none cursor-pointer"
                  style={{
                    background: `linear-gradient(to right, #8CC63F 0%, #8CC63F ${(quoteToSell / 10) * 100}%, #F5F5F5 ${(quoteToSell / 10) * 100}%, #F5F5F5 100%)`
                  }}
                />
                <div className="flex justify-between text-sm text-brand-gray-medium font-body mt-2">
                  <span>1 quota</span>
                  <span className="text-xl font-headings font-bold text-brand-green">{quoteToSell}</span>
                  <span>10 quote</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="bg-brand-green/10 border border-brand-green/30 rounded-card p-6">
                  <div className="text-brand-green text-sm mb-2 font-body">
                    Valore per Quota
                  </div>
                  <div className="text-3xl font-headings font-bold text-brand-gray-dark">
                    {formatEuro(valoreRiscattoPerQuota)}
                  </div>
                </div>

                <div className="bg-brand-orange/10 border border-brand-orange/30 rounded-card p-6">
                  <div className="text-brand-orange text-sm mb-2 font-body">
                    Totale che Ricevi
                  </div>
                  <div className="text-3xl font-headings font-bold text-brand-gray-dark">
                    {formatEuro(valoreRiscattoTotale)}
                  </div>
                </div>
              </div>

              <div className="bg-brand-orange/10 border-l-4 border-brand-orange rounded p-4 mb-6">
                <p className="text-sm text-brand-gray-dark font-body">
                  <strong className="text-brand-orange">Liquidità Immediata:</strong> L'uscita tramite
                  Piscina di Scambio garantisce liquidità immediata senza dover cercare un compratore esterno.
                  Il Notaio Automatico esegue il trasferimento istantaneamente sul tuo wallet.
                </p>
              </div>

              <div className="bg-brand-gray-light rounded-card p-4 mb-6">
                <p className="text-xs text-brand-gray-medium font-body">
                  <strong className="text-brand-gray-dark">Nota fiscale:</strong> Per ricevere il pagamento,
                  dovrai emettere una fattura elettronica per{' '}
                  <strong className="text-brand-gray-dark">servizi di promozione del network</strong>.
                  Il sistema ti guiderà passo dopo passo.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowLiquidityModal(false)}
                >
                  Annulla
                </Button>
                <Button
                  className="flex-1 bg-brand-green hover:bg-brand-green/80"
                  onClick={() => {
                    alert('Funzionalità disponibile dopo il collegamento wallet')
                    setShowLiquidityModal(false)
                  }}
                >
                  Procedi con Disinvestimento
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Flowchart Compliance */}
        <div className="mb-16 max-w-6xl mx-auto">
          <h2 className="font-headings text-4xl font-bold text-brand-gray-dark text-center mb-3 uppercase">
            Il Blindaggio: Come Funziona l'Incasso
          </h2>
          <p className="text-center text-brand-gray-medium mb-10 text-body font-body">
            100% conforme alla normativa italiana
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-brand-orange/10 border-2 border-brand-orange/30 rounded-card p-8">
                <div className="w-16 h-16 bg-brand-orange/20 rounded-card flex items-center justify-center mb-6 mx-auto">
                  <span className="text-4xl font-headings font-bold text-brand-orange">1</span>
                </div>
                <h3 className="font-headings text-xl font-bold text-brand-gray-dark text-center mb-4 uppercase inline-flex items-center gap-1 justify-center w-full">
                  Incasso Reale
                  <Tooltip content="Ogni volta che Metahodos fattura un cliente (consulenza, formazione Agile, workshop, ecc.), l'incasso viene registrato nel sistema. Questo è il punto di partenza di ogni distribuzione." position="top" />
                </h3>
                <p className="text-brand-gray-dark text-center text-sm font-body">
                  Metahodos riceve un pagamento da un cliente per una consulenza,
                  formazione o servizio erogato.
                </p>
              </div>
              {/* Arrow */}
              <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                <ArrowRight className="text-brand-orange" size={32} />
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-brand-pink/10 border-2 border-brand-pink/30 rounded-card p-8">
                <div className="w-16 h-16 bg-brand-pink/20 rounded-card flex items-center justify-center mb-6 mx-auto">
                  <span className="text-4xl font-headings font-bold text-brand-pink">2</span>
                </div>
                <h3 className="font-headings text-xl font-bold text-brand-gray-dark text-center mb-4 uppercase inline-flex items-center gap-1 justify-center w-full">
                  Caricamento Fattura
                  <Tooltip content="Per ricevere la rendita, ogni Pioniere emette una fattura elettronica per servizi di promozione del network. Questo garantisce la piena conformità fiscale e tracciabilità. La fattura giustifica legalmente la distribuzione." position="top" />
                </h3>
                <p className="text-brand-gray-dark text-center text-sm font-body">
                  Il Pioniere carica la propria <strong className="text-brand-gray-dark">fattura elettronica per servizi di promozione del network</strong> sul
                  sistema per giustificare la distribuzione.
                </p>
              </div>
              {/* Arrow */}
              <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                <ArrowRight className="text-brand-pink" size={32} />
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-brand-green/10 border-2 border-brand-green/30 rounded-card p-8">
              <div className="w-16 h-16 bg-brand-green/20 rounded-card flex items-center justify-center mb-6 mx-auto">
                <span className="text-4xl font-headings font-bold text-brand-green">3</span>
              </div>
              <h3 className="font-headings text-xl font-bold text-brand-gray-dark text-center mb-4 uppercase inline-flex items-center gap-1 justify-center w-full">
                Distribuzione Automatica
                <Tooltip content="Lo Smart Contract verifica la fattura caricata e, se valida, esegue automaticamente il trasferimento della rendita sul wallet del Pioniere. Tutto avviene in pochi secondi, senza intervento umano." position="top" />
              </h3>
              <p className="text-brand-gray-dark text-center text-sm font-body">
                Il <strong className="text-brand-green">Notaio Automatico</strong> valida la fattura e
                sblocca il pagamento istantaneo sul Nuovo Conto Corrente (Wallet).
              </p>
            </div>
          </div>

          <div className="mt-8 bg-brand-orange/10 border border-brand-orange/30 rounded-card p-6">
            <div className="flex items-start gap-4">
              <Shield className="text-brand-orange flex-shrink-0 mt-1" size={24} />
              <div>
                <h4 className="font-headings font-bold text-brand-gray-dark mb-2 uppercase">Conformità Fiscale Totale</h4>
                <p className="text-brand-gray-dark text-sm font-body">
                  Ogni distribuzione è supportata da una <strong>fattura elettronica regolare</strong> emessa dal Pioniere
                  per servizi di promozione del network. Il sistema garantisce la tracciabilità completa e la conformità
                  alla normativa italiana.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Trasparenza */}
        <div className="max-w-6xl mx-auto mb-16">
          <div className="bg-white border-2 border-brand-gray-border rounded-card p-8 shadow-card">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-brand-orange/20 rounded-card flex items-center justify-center">
                <BookOpen className="text-brand-orange" size={24} />
              </div>
              <div>
                <h2 className="font-headings text-3xl font-bold text-brand-gray-dark uppercase inline-flex items-center gap-2">
                  Libro Mastro Indistruttibile
                  <Tooltip content="Registro permanente di tutte le operazioni sulla blockchain. Nessuno può modificare, cancellare o nascondere le transazioni passate. Ogni Pioniere può verificare in autonomia ogni singola distribuzione effettuata." position="right" />
                </h2>
                <p className="text-brand-gray-medium font-body">Ogni transazione è pubblica e verificabile</p>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-brand-gray-border">
                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-sm">
                      Data
                    </th>
                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-sm">
                      Evento Incasso
                    </th>
                    <th className="text-right py-4 px-4 font-headings text-brand-gray-medium uppercase text-sm">
                      Importo
                    </th>
                    <th className="text-right py-4 px-4 font-headings text-brand-gray-medium uppercase text-sm">
                      Pool (20%)
                    </th>
                    <th className="text-center py-4 px-4 font-headings text-brand-gray-medium uppercase text-sm">
                      Stato Notaio
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {mockLedger.map((entry, i) => (
                    <tr
                      key={i}
                      className="border-b border-brand-gray-border hover:bg-brand-gray-light transition-colors"
                    >
                      <td className="py-4 px-4 text-brand-gray-medium text-sm whitespace-nowrap font-body">
                        {entry.data}
                      </td>
                      <td className="py-4 px-4 text-brand-gray-dark font-body font-medium">
                        {entry.evento}
                      </td>
                      <td className="py-4 px-4 text-right text-brand-orange font-headings font-bold">
                        {entry.importo}
                      </td>
                      <td className="py-4 px-4 text-right text-brand-green font-headings font-bold">
                        {entry.distribuzione}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-brand-green/20 text-brand-green border border-brand-green/30 rounded-full text-xs font-headings font-bold">
                          <CheckCircle size={14} />
                          {entry.stato}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-brand-gray-medium text-sm font-body">
                Aggiornamento in tempo reale • Verificabile su blockchain
              </p>
              <Button variant="secondary" className="flex items-center gap-2 font-headings uppercase">
                <FileText size={16} />
                Esporta Report
              </Button>
            </div>
          </div>
        </div>

        {/* CTA Finale */}
        <div className="text-center max-w-4xl mx-auto">
          <div className="bg-brand-orange rounded-card p-12 shadow-button">
            <h2 className="font-headings text-4xl font-bold text-white mb-4 uppercase">
              Diventa un Pioniere
            </h2>
            <p className="text-xl text-white font-body mb-8">
              Entra nella Relazione Societaria con trasparenza totale e rendita automatica
            </p>
            <BrandDots className="justify-center mb-8" size="md" />
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-brand-orange hover:bg-gray-100 font-headings font-bold uppercase text-lg px-8 py-4 shadow-button">
                <Users size={20} className="mr-2" />
                Richiedi Invito
              </Button>
              <Button variant="secondary" className="border-2 border-white text-white hover:bg-white/10 font-headings font-bold uppercase text-lg px-8 py-4">
                <BookOpen size={20} className="mr-2" />
                Leggi Whitepaper
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
