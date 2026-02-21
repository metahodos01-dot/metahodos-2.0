'use client'

import { syncUser } from '@/app/actions/admin'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import {
  User as FirebaseUser,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc, Timestamp } from 'firebase/firestore'
import { auth, db } from './firebase'
import { User } from './types'

interface AuthContextType {
  firebaseUser: FirebaseUser | null
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string, inviteToken: string) => Promise<void>
  signOut: () => Promise<void>
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Check if Firebase is configured (not using placeholder values)
const isFirebaseConfigured = () => {
  return process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== 'your-api-key-here' &&
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== undefined &&
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY !== ''
}

// Demo user for development when Firebase is not configured
const DEMO_USER: User = {
  uid: 'demo-user-123',
  email: 'demo@metahodos.com',
  name: 'Francesco Rossi',
  role: 'admin',
  company: 'SACMI',
  bio: 'Leader innovativo appassionato di metodologie Agile e Lean',
  invitedBy: 'system',
  createdAt: new Date(),
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // If Firebase is not configured, just stop loading (user stays null until login)
    if (!isFirebaseConfigured() || !auth) {
      console.log('🎭 Demo Mode: Firebase non configurato')
      setLoading(false)
      return
    }

    // Normal Firebase auth flow
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser)

      if (firebaseUser) {
        // Fetch user data from Firestore
        let userData: User | null = null;
        try {
          if (db) {
            const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid))
            if (userDoc.exists()) {
              const data = userDoc.data();
              userData = {
                ...data,
                createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
              } as User
            }
          }
        } catch (error) {
          console.error('Error fetching user data:', error)
        }

        if (!userData) {
          // Fallback / First time login if Firestore doc missing
          userData = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || '',
            name: firebaseUser.displayName || '',
            role: 'member',
            company: null,
            invitedBy: null,
            createdAt: new Date(),
          }
        }

        setUser(userData)

        // Sync to Neon DB
        try {
          await syncUser({
            uid: userData.uid,
            email: userData.email,
            name: userData.name,
            role: userData.role,
            company: userData.company || undefined,
            bio: userData.bio || undefined
          })
        } catch (e) {
          console.error('Failed to sync user to Neon:', e)
        }

      } else {
        setUser(null)
      }

      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    if (!isFirebaseConfigured() || !auth) {
      console.log('🎭 Demo Mode: Simulando login')
      setUser(DEMO_USER)
      return
    }
    await signInWithEmailAndPassword(auth, email, password)
  }

  const signUp = async (email: string, password: string, name: string, inviteToken: string) => {
    if (!isFirebaseConfigured() || !auth || !db) {
      console.log('🎭 Demo Mode: Simulando registrazione')
      setUser(DEMO_USER)
      return
    }

    // Verify invite token
    const inviteDoc = await getDoc(doc(db, 'invites', inviteToken))

    if (!inviteDoc.exists()) {
      throw new Error('Invito non valido')
    }

    const invite = inviteDoc.data()

    if (invite.used) {
      throw new Error('Questo invito è già stato utilizzato')
    }

    if (invite.expiresAt.toDate() < new Date()) {
      throw new Error('Questo invito è scaduto')
    }

    if (invite.email.toLowerCase() !== email.toLowerCase()) {
      throw new Error('Email non corrisponde all\'invito')
    }

    // Create Firebase Auth user
    const { user: newFirebaseUser } = await createUserWithEmailAndPassword(auth, email, password)

    // Create user document in Firestore
    const newUser: User = {
      uid: newFirebaseUser.uid,
      email: email,
      name: name,
      role: 'member',
      company: '',
      invitedBy: invite.invitedBy,
      createdAt: new Date(),
    }

    // Convert Date back to Timestamp for Firestore
    const firestoreUser = {
      ...newUser,
      createdAt: Timestamp.fromDate(newUser.createdAt)
    }

    await setDoc(doc(db, 'users', newFirebaseUser.uid), firestoreUser)

    // Mark invite as used
    await setDoc(doc(db, 'invites', inviteToken), { ...invite, used: true }, { merge: true })

    setUser(newUser)

    // Sync to Neon DB
    try {
      await syncUser({
        uid: newUser.uid,
        email: newUser.email,
        name: newUser.name,
        role: newUser.role,
        company: newUser.company || undefined,
        bio: newUser.bio || undefined
      })
    } catch (e) {
      console.error('Failed to sync user to Neon:', e)
    }
  }

  const signOut = async () => {
    if (!isFirebaseConfigured() || !auth) {
      console.log('🎭 Demo Mode: Simulando logout')
      setUser(null)
      return
    }
    await firebaseSignOut(auth)
    setUser(null)
  }

  const isAdmin = user?.role === 'admin'

  return (
    <AuthContext.Provider value={{
      firebaseUser,
      user,
      loading,
      signIn,
      signUp,
      signOut,
      isAdmin
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
