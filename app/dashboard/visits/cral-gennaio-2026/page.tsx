'use client'

import { Card } from '@/components/ui/Card'
import { BrandDots } from '@/components/ui/BrandDots'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Users,
  Play,
  Quote,
} from 'lucide-react'

const testimonials = [
  {
    name: 'Lorenzo',
    company: 'SACMI',
    quote: 'Siamo partiti dal prodotto e siamo saliti fino alla strategia - cosa che inizialmente non pensavo neanche lontanamente.',
    color: 'brand-pink',
  },
  {
    name: 'Leonardo',
    company: 'LMA',
    quote: 'Ok Agile ma Hoshin Kanri è stata la vera rivelazione, sono riuscito a trasmettere finalmente una strategia a 10 anni e non a 2.',
    color: 'brand-orange',
  },
  {
    name: 'Marco',
    company: 'Reale Mutua',
    quote: 'Quello con Francesco è un percorso di crescita metodologica iniziato 4 anni fa.',
    color: 'brand-green',
  },
  {
    name: 'Francesco',
    company: 'ATA',
    quote: 'Con 20 persone fa trattori per l\'esercito NATO e ha trasformato la sala riunioni in un\'Obeya - i clienti rimangono a bocca aperta. Con Franz oggi lavoriamo affrontando un problema alla volta.',
    color: 'brand-pink',
  },
  {
    name: 'Carmela',
    company: 'Easyfrontier',
    quote: 'Il semino piantato 5 anni fa ha dato frutti.',
    color: 'brand-orange',
  },
]

const nextSteps = [
  {
    number: '1',
    title: 'Incontri ogni 6 mesi',
    description: 'Rotando nelle sedi delle nostre aziende. Prossima tappa: Modena, ospiti di ATA.',
  },
  {
    number: '2',
    title: 'Sperimentiamo insieme',
    description: 'Quando c\'è qualcosa di nuovo che vale la pena provare, lo facciamo in gruppo. L\'AI Process Design Lab è il primo esempio.',
  },
  {
    number: '3',
    title: 'Restiamo connessi',
    description: 'Gruppo WhatsApp del network attivo. Chi non c\'è ancora, scriva a Franz.',
  },
  {
    number: '4',
    title: 'Un\'app tutta nostra',
    description: 'Una piattaforma esclusiva per condividere materiale, documentare visite, sperimentazioni e ricevere contenuti curati.',
  },
]

export default function CralGennaio2026Page() {
  return (
    <div className="p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Back button */}
      <Link
        href="/dashboard/visits"
        className="inline-flex items-center gap-2 text-brand-gray-medium hover:text-brand-orange transition-colors mb-6"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Torna alle visite</span>
      </Link>

      {/* Hero */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <Image
          src="/images/cral-evento-20260120.jpg"
          alt="Evento CRAL - 20 Gennaio 2026"
          width={1200}
          height={600}
          className="w-full h-[300px] lg:h-[400px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-gray-dark/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <div className="flex flex-wrap gap-4 text-sm text-white/80 mb-3">
            <span className="flex items-center gap-1">
              <Calendar size={14} />
              20 Gennaio 2026
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} />
              CRAL
            </span>
            <span className="flex items-center gap-1">
              <Users size={14} />
              Network Metahodos
            </span>
          </div>
          <h1 className="font-headings text-3xl lg:text-5xl font-bold text-white">
            LEADER CHE EVOLVONO INSIEME
          </h1>
        </div>
      </div>

      <BrandDots />

      {/* Synthesis - Main message */}
      <Card hover={false} className="mb-8">
        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-brand-gray-dark font-medium leading-relaxed mb-6">
            Non <em>&quot;che siete&quot;</em>. <strong>Che siamo.</strong>
          </p>
          <p className="text-brand-gray-medium leading-relaxed">
            Perch&eacute; luned&igrave; al CRAL ho capito una cosa che in realt&agrave; dentro di me sapevo gi&agrave;, ma che adesso mi &egrave; cristallina: <strong className="text-brand-gray-dark">io non sono il vostro consulente. Io sono uno di voi</strong> &mdash; con un ruolo specifico, quello di facilitare la crescita, la sperimentazione e la contaminazione tra tutti noi.
          </p>
          <p className="text-brand-gray-medium leading-relaxed">
            E quello che si &egrave; creato in questi anni non &egrave; un portfolio clienti. &Egrave; qualcosa di molto pi&ugrave; speciale: <strong className="text-brand-orange">un network di leader innovativi e coraggiosi.</strong>
          </p>
          <p className="text-brand-gray-medium leading-relaxed">
            Un network di persone e aziende che hanno <strong className="text-brand-orange">fame nel DNA</strong>. Fame di innovazione, fame di cambiamento, di crescere, di evolvere. E soprattutto il coraggio di cercare strade nuove quando sarebbe pi&ugrave; comodo stare fermi.
          </p>
          <p className="text-brand-gray-medium leading-relaxed italic">
            Agile non &egrave; mai stato il fine. &Egrave; solo il modo pratico di soddisfare questa nostra indole comune.
          </p>
        </div>
      </Card>

      {/* Video Section */}
      <div className="mb-8">
        <h2 className="font-headings text-2xl lg:text-3xl font-bold text-brand-gray-dark uppercase mb-6 flex items-center gap-3">
          <Play size={24} className="text-brand-orange" />
          I video dell&apos;evento
        </h2>
        {/* TODO: Replace YOUTUBE_ID placeholders with actual YouTube video IDs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card hover={false}>
            <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
              Montaggio Agile Reale Mutua
            </h3>
            <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden bg-brand-gray-light">
              <div className="absolute inset-0 flex items-center justify-center text-brand-gray-medium">
                Video in arrivo...
              </div>
            </div>
          </Card>
          <Card hover={false}>
            <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
              Intervista Leonardo - Agile
            </h3>
            <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden bg-brand-gray-light">
              <div className="absolute inset-0 flex items-center justify-center text-brand-gray-medium">
                Video in arrivo...
              </div>
            </div>
          </Card>
        </div>
        <Card hover={false} className="mt-6">
          <h3 className="font-headings font-bold text-lg text-brand-gray-dark mb-3 uppercase">
            Intervista al Capo Reale Mutua
          </h3>
          <div className="relative w-full pt-[56.25%] rounded-xl overflow-hidden bg-brand-gray-light">
            <div className="absolute inset-0 flex items-center justify-center text-brand-gray-medium">
              Video in arrivo...
            </div>
          </div>
        </Card>
      </div>

      {/* Testimonials */}
      <div className="mb-8">
        <h2 className="font-headings text-2xl lg:text-3xl font-bold text-brand-gray-dark uppercase mb-6 flex items-center gap-3">
          <Quote size={24} className="text-brand-pink" />
          Quello che mi porto a casa
        </h2>
        <p className="text-brand-gray-medium mb-6 text-lg">
          Ogni storia raccontata marted&igrave; mi ha confermato che il metodo funziona quando le persone ci credono.
        </p>
        <div className="space-y-4">
          {testimonials.map((t) => (
            <Card key={t.name} hover={false}>
              <div className="flex items-start gap-4">
                <div className={`w-1.5 rounded-full self-stretch bg-${t.color} flex-shrink-0`} />
                <div>
                  <p className="text-brand-gray-dark leading-relaxed mb-2 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p className="text-sm font-bold text-brand-gray-medium">
                    {t.name} <span className="font-normal">&mdash; {t.company}</span>
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
        <div className="mt-6 p-6 bg-brand-orange/5 border border-brand-orange/20 rounded-2xl">
          <p className="text-brand-gray-dark text-lg leading-relaxed">
            Questa roba mi emoziona. Non perch&eacute; sono bravo io. <strong>Perch&eacute; l&apos;avete fatto voi. Perch&eacute; l&apos;abbiamo fatto insieme.</strong>
          </p>
        </div>
      </div>

      {/* Next Steps */}
      <div className="mb-8">
        <h2 className="font-headings text-2xl lg:text-3xl font-bold text-brand-gray-dark uppercase mb-6">
          Come funziona il network da oggi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {nextSteps.map((step) => (
            <Card key={step.number} hover={false}>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-brand-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="font-headings font-bold text-brand-orange text-lg">{step.number}</span>
                </div>
                <div>
                  <h3 className="font-headings font-bold text-brand-gray-dark mb-1">{step.title}</h3>
                  <p className="text-sm text-brand-gray-medium leading-relaxed">{step.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* AI Section */}
      <Card hover={false} className="bg-brand-gray-dark text-white mb-8">
        <h2 className="font-headings text-2xl lg:text-3xl font-bold uppercase mb-4">
          L&apos;AI: il prossimo esperimento
        </h2>
        <p className="text-gray-300 leading-relaxed mb-4">
          Dopo 4 anni che smanetto con l&apos;intelligenza artificiale, sono arrivato a una certezza:
        </p>
        <blockquote className="border-l-4 border-brand-orange pl-4 mb-6">
          <p className="text-xl font-headings font-bold text-white">
            L&apos;esecuzione &egrave; delegabile alla macchina. Totalmente.
          </p>
        </blockquote>
        <p className="text-gray-300 leading-relaxed mb-4">
          Ve l&apos;ho dimostrato dal vivo:
        </p>
        <ul className="space-y-2 text-gray-300 mb-6">
          <li className="flex items-start gap-2">
            <span className="text-brand-orange mt-1">&#9679;</span>
            <span><strong className="text-white">Comet</strong> che prende il controllo del browser e scarica listini da siti web</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-orange mt-1">&#9679;</span>
            <span><strong className="text-white">n8n</strong> che orchestra workflow automatici</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-brand-orange mt-1">&#9679;</span>
            <span><strong className="text-white">Claude Code</strong> che genera app intere semplicemente parlandoci</span>
          </li>
        </ul>
        <p className="text-gray-300 leading-relaxed mb-4">
          Le macchine oggi fanno gi&agrave; tutto. Lo fanno meglio. Lo fanno prima. Ed &egrave; gratis. &Egrave; una rivoluzione vera. Dobbiamo cavalcare il cambiamento da leader.
        </p>
        <div className="p-4 bg-white/10 rounded-xl">
          <p className="text-white leading-relaxed">
            Il nostro ruolo? Noi siamo leader e dobbiamo investire sui nostri futuri giovani manager facendoli diventare <strong className="text-brand-orange">gli architetti. Gli strateghi. I direttori d&apos;orchestra di strumenti AI.</strong> Quelli che decidono COSA deve succedere.
          </p>
        </div>
      </Card>

      <BrandDots className="justify-center" />
    </div>
  )
}
