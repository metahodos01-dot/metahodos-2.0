'use server'

import { db } from '@/db'
import { invites, users } from '@/db/schema'
import { desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

// --- Invites ---

export async function createInvite(data: {
    email: string
    invitedBy: string
    expiresInDays?: number
}) {
    try {
        const id = `INV-${new Date().getFullYear()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
        const expiresAt = new Date()
        expiresAt.setDate(expiresAt.getDate() + (data.expiresInDays || 7))

        await db.insert(invites).values({
            id,
            email: data.email,
            invitedBy: data.invitedBy,
            expiresAt,
            used: false, // Default
        })

        revalidatePath('/admin')
        return { success: true, id }
    } catch (error) {
        console.error('Failed to create invite:', error)
        return { success: false, error: 'Failed to create invite' }
    }
}

export async function getInvites() {
    try {
        const allInvites = await db.select().from(invites).orderBy(desc(invites.createdAt))
        return allInvites
    } catch (error) {
        console.error('Failed to fetch invites:', error)
        return []
    }
}

// --- Users ---

export async function getUsers() {
    try {
        const allUsers = await db.select().from(users).orderBy(desc(users.createdAt))
        return allUsers
    } catch (error) {
        console.error('Failed to fetch users:', error)
        return []
    }
}

export async function syncUser(userData: {
    uid: string
    email: string
    name: string
    role?: 'admin' | 'member'
    company?: string
    bio?: string
}) {
    // Upsert user (create if not exists, update if exists)
    try {
        await db.insert(users).values({
            uid: userData.uid,
            email: userData.email,
            name: userData.name,
            role: userData.role || 'member',
            company: userData.company,
            bio: userData.bio
        }).onConflictDoUpdate({
            target: users.uid,
            set: {
                email: userData.email,
                name: userData.name,
                // Don't overwrite role if it exists, unless explicitly provided? 
                // For now, let's just update basic info
                company: userData.company,
                bio: userData.bio
            }
        })
        return { success: true }
    } catch (error) {
        console.error('Failed to sync user:', error)
        return { success: false }
    }
}
