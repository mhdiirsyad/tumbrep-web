import { headers } from "next/headers";
import { redirect } from "next/navigation";

export type UserRole = "guest" | "merchant" | "admin";

export interface AuthUser {
    id: string;
    role: UserRole;
}

/**
 * Ambil user auth info dari headers (di-set oleh proxy)
 * Gunakan di Server Component
 */
export async function getAuthUserFromHeaders(): Promise<AuthUser | null> {
    const headersList = await headers();
    const userId = headersList.get("X-User-ID");
    const userRole = (headersList.get("X-User-Role") || "guest") as UserRole;

    if (!userId) return null;

    return {
        id: userId,
        role: userRole,
    };
}

/**
 * Proteksi halaman - hanya role tertentu yang boleh akses
 * Gunakan di awal Server Component
 * 
 * @param allowedRoles - array role yang boleh akses
 * @throws redirect() jika tidak authorized
 */
export async function requireAuth(allowedRoles: UserRole[]) {
    const user = await getAuthUserFromHeaders();

    if (!user || !allowedRoles.includes(user.role)) {
        redirect("/unauthorized");
    }

    return user;
}

/**
 * Check auth tanpa redirect - return user atau null
 * Gunakan untuk conditional rendering
 */
export async function checkAuth() {
    return await getAuthUserFromHeaders();
}
