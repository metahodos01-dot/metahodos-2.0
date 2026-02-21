export const dynamic = 'force-dynamic'

import { getInvites, getUsers } from '@/app/actions/admin'
import AdminClient from './admin-client'

// This is a Server Component
export default async function AdminPage() {
    const invites = await getInvites()
    const users = await getUsers()

    return <AdminClient initialInvites={invites} initialUsers={users} />
}
