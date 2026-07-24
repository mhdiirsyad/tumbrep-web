import { and, eq } from "drizzle-orm";
import { db } from "../db";
import { user } from "../db/schema";
import { createClient } from "../supabase/server";

/**
 * Cek apakah user yang login adalah admin (query langsung ke DB).
 * Reusable untuk semua server action yang butuh otorisasi admin.
 */
export async function checkAdmin() {
    const supabase = await createClient()
    const { data: { user: authUser } } = await supabase.auth.getUser()

    if (!authUser) return { isAdmin: false as const, user: null }

    const adminUser = await db.query.user.findFirst({
        where: and(
            eq(user.id, authUser.id),
            eq(user.role, 'admin')
        )
    })

    return { isAdmin: !!adminUser, user: authUser }
}
