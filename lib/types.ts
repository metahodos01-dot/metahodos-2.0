import { Timestamp } from 'firebase/firestore'

// User types
export interface User {
  uid: string
  email: string
  name: string
  role: 'admin' | 'member'
  company: string | null
  companyLogo?: string | null
  bio?: string | null
  invitedBy: string | null
  createdAt: Date
}

// Invite types
export interface Invite {
  id: string
  email: string
  invitedBy: string
  createdAt: Date
  expiresAt: Date
  used: boolean
}

// Material types
export type MaterialCategory = 'Template' | 'Metodologie' | 'Presentazioni' | 'Altro'

export interface Material {
  id: string
  title: string
  category: MaterialCategory
  tags: string[]
  fileUrl: string
  fileName: string
  fileSize: number
  uploadedBy: string
  createdAt: Timestamp
}

// Visit types
export interface Comment {
  id: string
  authorId: string
  authorName?: string
  content: string
  createdAt: Timestamp
}

export interface Visit {
  id: string
  title: string
  date: Timestamp
  hostCompany: string
  description: string
  photos: string[]
  participants: string[]
  comments: Comment[]
  createdBy: string
  createdAt: Timestamp
}

// Experience types
export type Methodology = 'Agile' | 'Hoshin Kanri' | 'Obeya' | 'Lean' | 'Scrum' | 'Kanban' | 'Altro'

export interface Experience {
  id: string
  title: string
  content: string
  methodologies: Methodology[]
  attachments: string[]
  authorId: string
  authorName?: string
  likes: string[]
  createdAt: Timestamp
}

// AI Proposal types
export interface ProposalComment {
  id: string
  authorId: string
  authorName?: string
  content: string
  createdAt: Timestamp
}

export interface AIProposal {
  id: string
  title: string
  icon: string
  description: string
  example: string
  votes: string[]
  comments: ProposalComment[]
  order: number
  createdAt: Timestamp
}

// Event types
export type EventType = 'Visita aziendale' | 'AI Lab' | 'Incontro semestrale' | 'Altro'

export interface Event {
  id: string
  title: string
  type: EventType
  date: Timestamp
  endDate?: Timestamp
  location: string
  description: string
  rsvpYes: string[]
  rsvpNo: string[]
  createdBy: string
  createdAt: Timestamp
}

// Voting config
export interface VotingConfig {
  maxVotesPerUser: number
  deadline: Timestamp
  title: string
  subtitle: string
  isActive: boolean
}
