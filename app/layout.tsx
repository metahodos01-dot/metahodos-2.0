import type { Metadata } from 'next'
import { Saira_Condensed, Lato } from 'next/font/google'
import './globals.css'
import { AuthProvider } from '@/lib/auth-context'

const sairaCondensed = Saira_Condensed({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-saira',
  display: 'swap',
})

const lato = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-lato',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Metahodos 2.0 | Network di Leader Innovativi',
  description: 'Piattaforma esclusiva per il network di leader innovativi - Metahodos 2.0',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={`${sairaCondensed.variable} ${lato.variable}`}>
      <body className="font-body antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  )
}
