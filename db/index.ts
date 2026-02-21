import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL is not set. Using a dummy connection string for build purposes.');
}

const sql = neon(process.env.DATABASE_URL || 'postgresql://dummy:dummy@dummy.neon.tech/dummy');
export const db = drizzle(sql, { schema });
