import { pgTable, text, boolean, timestamp, uuid } from 'drizzle-orm/pg-core';
import { type User as UserType } from '@/lib/types'; // Import existing types if needed for reference

// Users Table
export const users = pgTable('users', {
    uid: text('uid').primaryKey(), // Firebase UID will be the Primary Key
    email: text('email').notNull(),
    name: text('name').notNull(),
    role: text('role', { enum: ['admin', 'member'] }).notNull().default('member'),
    company: text('company'),
    bio: text('bio'),
    invitedBy: text('invited_by'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Invites Table
export const invites = pgTable('invites', {
    id: text('id').primaryKey(), // The invite code itself (e.g., INV-2026-ALPHA)
    email: text('email').notNull(),
    invitedBy: text('invited_by').notNull(), // User UID of the inviter
    createdAt: timestamp('created_at').defaultNow().notNull(),
    expiresAt: timestamp('expires_at').notNull(),
    used: boolean('used').default(false).notNull(),
});
