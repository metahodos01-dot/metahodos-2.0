'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/auth-context'
import { useRouter } from 'next/navigation'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { BrandDots } from '@/components/ui/BrandDots'
import {
    Shield,
    Users,
    Plus,
    Copy,
    CheckCircle,
    XCircle,
    Clock,
    Search,
    MoreVertical,
    ArrowLeft
} from 'lucide-react'
import type { Invite, User as UserType } from '@/lib/types'
import { createInvite } from '@/app/actions/admin'

interface AdminClientProps {
    initialInvites: Invite[]
    initialUsers: UserType[]
}

export default function AdminClient({ initialInvites, initialUsers }: AdminClientProps) {
    const { user } = useAuth()
    const router = useRouter()
    const [activeTab, setActiveTab] = useState<'invites' | 'users'>('invites')
    const [showInviteModal, setShowInviteModal] = useState(false)
    const [newInviteData, setNewInviteData] = useState({ email: '' })
    const [isGenerating, setIsGenerating] = useState(false)

    // Admin Check (Client-side protection)
    useEffect(() => {
        if (user && user.role !== 'admin') {
            router.push('/dashboard')
        }
    }, [user, router])

    if (!user || user.role !== 'admin') {
        return null
    }

    const handleGenerateInvite = async () => {
        if (!newInviteData.email) return
        setIsGenerating(true)

        try {
            const result = await createInvite({
                email: newInviteData.email,
                invitedBy: user.uid
            })

            if (result.success) {
                setShowInviteModal(false)
                setNewInviteData({ email: '' })
                router.refresh() // Refresh server data
                alert(`Invito creato con successo! Codice: ${result.id}`)
            } else {
                alert('Errore nella creazione dell\'invito')
            }
        } catch (error) {
            console.error(error)
            alert('Si è verificato un errore')
        } finally {
            setIsGenerating(false)
        }
    }

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text)
        alert('Codice copiato!')
    }

    // Use props directly (or state if we wanted optimistic updates, but router.refresh is simpler for Admin)
    const invites = initialInvites
    const users = initialUsers

    return (
        <div className="min-h-screen bg-brand-gray-light p-6 lg:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <Button
                        variant="ghost"
                        className="mb-4 pl-0 hover:bg-transparent text-brand-gray-medium hover:text-brand-gray-dark"
                        onClick={() => router.push('/dashboard')}
                    >
                        <ArrowLeft size={20} className="mr-2" />
                        Torna alla Dashboard
                    </Button>
                    <h1 className="font-headings text-4xl lg:text-5xl font-bold text-brand-gray-dark mb-2 flex items-center gap-3">
                        <Shield className="text-brand-orange" size={40} />
                        ADMIN DASHBOARD
                    </h1>
                    <p className="text-brand-gray-medium text-lg">
                        Gestione accessi e utenti del network
                    </p>
                </div>
                <div className="flex gap-4">
                    <div className="text-right hidden md:block">
                        <p className="text-sm font-bold text-brand-gray-dark">Admin Loggato</p>
                        <p className="text-xs text-brand-gray-medium">{user.email}</p>
                    </div>
                </div>
            </div>

            <BrandDots className="mb-8" />

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                <Card hover={false} className="bg-brand-gray-dark text-white border-none">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-brand-gray-medium text-sm mb-1">Utenti Totali</p>
                            <p className="text-4xl font-headings font-bold">{users.length}</p>
                        </div>
                        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                            <Users size={24} className="text-white" />
                        </div>
                    </div>
                </Card>
                <Card hover={false}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-brand-gray-medium text-sm mb-1">Inviti Attivi</p>
                            <p className="text-4xl font-headings font-bold text-brand-orange">
                                {invites.filter(i => !i.used).length}
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-brand-orange/10 rounded-xl flex items-center justify-center">
                            <Clock size={24} className="text-brand-orange" />
                        </div>
                    </div>
                </Card>
                <Card hover={false}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-brand-gray-medium text-sm mb-1">Tasso Attivazione</p>
                            <p className="text-4xl font-headings font-bold text-brand-green">
                                {invites.length > 0 ? Math.round((invites.filter(i => i.used).length / invites.length) * 100) : 0}%
                            </p>
                        </div>
                        <div className="w-12 h-12 bg-brand-green/10 rounded-xl flex items-center justify-center">
                            <CheckCircle size={24} className="text-brand-green" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 border-b border-brand-gray-border">
                <button
                    className={`px-4 py-2 font-headings font-bold transition-colors ${activeTab === 'invites'
                        ? 'text-brand-orange border-b-2 border-brand-orange'
                        : 'text-brand-gray-medium hover:text-brand-gray-dark'
                        }`}
                    onClick={() => setActiveTab('invites')}
                >
                    Gestione Inviti
                </button>
                <button
                    className={`px-4 py-2 font-headings font-bold transition-colors ${activeTab === 'users'
                        ? 'text-brand-orange border-b-2 border-brand-orange'
                        : 'text-brand-gray-medium hover:text-brand-gray-dark'
                        }`}
                    onClick={() => setActiveTab('users')}
                >
                    Utenti Registrati
                </button>
            </div>

            {/* Invites Content */}
            {activeTab === 'invites' && (
                <Card hover={false}>
                    <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                        <h2 className="font-headings font-bold text-xl text-brand-gray-dark uppercase">
                            Inviti Recenti
                        </h2>
                        <Button onClick={() => setShowInviteModal(true)} className="bg-brand-orange hover:bg-brand-orange/80">
                            <Plus size={18} className="mr-2" />
                            Nuovo Invito
                        </Button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-brand-gray-border">
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Stato</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Email</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Codice</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Scadenza</th>
                                    <th className="text-right py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Azioni</th>
                                </tr>
                            </thead>
                            <tbody>
                                {invites.map((invite) => (
                                    <tr key={invite.id} className="border-b border-brand-gray-border hover:bg-brand-gray-light transition-colors">
                                        <td className="py-4 px-4">
                                            {invite.used ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-brand-green/20 text-brand-green rounded-full text-xs font-bold">
                                                    <CheckCircle size={12} /> Usato
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-brand-orange/20 text-brand-orange rounded-full text-xs font-bold">
                                                    <Clock size={12} /> Attivo
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-4 px-4 font-medium text-brand-gray-dark">{invite.email}</td>
                                        <td className="py-4 px-4 font-mono text-sm bg-brand-gray-light rounded px-2">{invite.id}</td>
                                        <td className="py-4 px-4 text-brand-gray-medium text-sm">
                                            {new Date(invite.expiresAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <Button variant="ghost" size="sm" onClick={() => copyToClipboard(`https://metahodos.com/invite?token=${invite.id}`)}>
                                                <Copy size={16} className="text-brand-gray-medium hover:text-brand-orange" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                {invites.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="py-8 text-center text-brand-gray-medium">
                                            Nessun invito creato.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Users Content */}
            {activeTab === 'users' && (
                <Card hover={false}>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-headings font-bold text-xl text-brand-gray-dark uppercase">
                            Lista Utenti
                        </h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-brand-gray-medium" size={18} />
                            <input
                                type="text"
                                placeholder="Cerca utente..."
                                className="pl-10 pr-4 py-2 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-brand-gray-border">
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Utente</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Ruolo</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Azienda</th>
                                    <th className="text-left py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Data Iscrizione</th>
                                    <th className="text-right py-4 px-4 font-headings text-brand-gray-medium uppercase text-xs">Azioni</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u.uid} className="border-b border-brand-gray-border hover:bg-brand-gray-light transition-colors">
                                        <td className="py-4 px-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-brand-gray-dark text-white flex items-center justify-center font-bold text-xs">
                                                    {u.name.slice(0, 2).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-brand-gray-dark text-sm">{u.name}</p>
                                                    <p className="text-xs text-brand-gray-medium">{u.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-4">
                                            {u.role === 'admin' ? (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-brand-pink/20 text-brand-pink rounded-full text-xs font-bold">
                                                    <Shield size={12} /> Admin
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-1 px-2 py-1 bg-brand-green/20 text-brand-green rounded-full text-xs font-bold">
                                                    <Users size={12} /> Pioniere
                                                </span>
                                            )}
                                        </td>
                                        <td className="py-4 px-4 text-brand-gray-medium">{u.company || '-'}</td>
                                        <td className="py-4 px-4 text-brand-gray-medium text-sm">
                                            {new Date(u.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="py-4 px-4 text-right">
                                            <Button variant="ghost" size="sm">
                                                <MoreVertical size={16} className="text-brand-gray-medium" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                                {users.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="py-8 text-center text-brand-gray-medium">
                                            Nessun utente registrato.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* New Invite Modal */}
            {showInviteModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-card p-6 max-w-md w-full shadow-2xl">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-headings text-xl font-bold text-brand-gray-dark uppercase">
                                Genera Nuovo Invito
                            </h3>
                            <button
                                onClick={() => setShowInviteModal(false)}
                                className="text-brand-gray-medium hover:text-brand-gray-dark"
                            >
                                <XCircle size={24} />
                            </button>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div>
                                <label className="block text-sm font-medium text-brand-gray-dark mb-1">Email Destinatario</label>
                                <input
                                    type="email"
                                    value={newInviteData.email}
                                    onChange={(e) => setNewInviteData({ email: e.target.value })}
                                    className="w-full px-4 py-2 border border-brand-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
                                    placeholder="nome@azienda.com"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button variant="secondary" className="flex-1" onClick={() => setShowInviteModal(false)}>
                                Annulla
                            </Button>
                            <Button
                                className="flex-1 bg-brand-orange hover:bg-brand-orange/80"
                                onClick={handleGenerateInvite}
                                disabled={isGenerating}
                            >
                                {isGenerating ? 'Generazione...' : 'Genera Token'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
