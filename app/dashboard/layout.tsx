'use client'

import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Home, FileText, Building2, Lightbulb, Calendar, Wrench, User, LogOut, Menu, Shield, Lock } from 'lucide-react'
import { useState } from 'react'
import { BrandDots } from '@/components/ui/BrandDots'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, signOut } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    // Skip redirect in demo mode
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-gray-light flex items-center justify-center">
        <BrandDots />
      </div>
    )
  }

  if (!user) {
    return null
  }

  const navItems = [
    { icon: Home, label: 'Dashboard', href: '/dashboard' },
    { icon: FileText, label: 'Materiali', href: '/dashboard/materials' },
    { icon: Building2, label: 'Visite', href: '/dashboard/visits' },
    { icon: Lightbulb, label: 'Esperienze', href: '/dashboard/experiences' },
    { icon: Calendar, label: 'Lab AI', href: '/dashboard/lab' },
    { icon: Shield, label: 'Blockchain', href: '/dashboard/blockchain' },
    // { icon: Calendar, label: 'Calendario', href: '/dashboard/calendar' }, // Avoid duplicate key if icon is same
    { icon: Wrench, label: 'Strumenti', href: '/dashboard/tools' },
    { icon: User, label: 'Profilo', href: '/dashboard/profile' },
  ]

  if (user.role === 'admin') {
    navItems.push({ icon: Lock, label: 'Admin', href: '/admin' })
  }

  return (
    <div className="min-h-screen bg-brand-gray-light">
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-brand-gray-border px-4 py-3 flex items-center justify-between">
        <h1 className="font-headings text-xl font-bold text-brand-gray-dark">
          METAHODOS 2.0
        </h1>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-brand-gray-light rounded-lg transition-colors"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-white border-r border-brand-gray-border
          transform transition-transform duration-300 ease-in-out z-50
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-brand-gray-border">
          <h1 className="font-headings text-2xl font-bold text-brand-gray-dark mb-2">
            METAHODOS 2.0
          </h1>
          <BrandDots />
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all group ${isActive
                  ? 'bg-brand-orange/10 text-brand-orange font-bold shadow-sm'
                  : 'text-brand-gray-medium hover:bg-brand-gray-light hover:text-brand-orange'
                  }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon
                  size={20}
                  className={`transition-transform ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}
                />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User Info & Logout */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-brand-gray-border bg-white">
          <div className="mb-3">
            <p className="font-semibold text-brand-gray-dark text-sm">{user.name}</p>
            <p className="text-xs text-brand-gray-medium">{user.company || 'Nessuna azienda'}</p>
          </div>
          <button
            onClick={() => signOut()}
            className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors w-full"
          >
            <LogOut size={16} />
            <span>Esci</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        {children}
      </main>
    </div>
  )
}
