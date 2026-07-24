import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { updateSession } from "./lib/supabase/proxy";

type UserRole = "guest" | "merchant" | "admin";

// Route protection config
const PROTECTED_ROUTES: Record<string, UserRole[]> = {
    "/admin": ["admin"],
    "/merchant": ["merchant", "admin"],
};

export async function proxy(request: NextRequest) {
    // 1. Panggil Supabase proxy untuk fetch auth + role
    const response = await updateSession(request)

    // 2. Ambil role dari headers yang di-set oleh Supabase proxy
    const userRole = (response.headers.get("X-User-Role") || "guest") as UserRole
    const userId = response.headers.get("X-User-ID")

    // 3. Check route authorization
    const pathname = request.nextUrl.pathname
    const protectedRoute = Object.entries(PROTECTED_ROUTES).find(
        ([route]) => pathname.startsWith(route)
    )

    if (protectedRoute) {
        const [route, allowedRoles] = protectedRoute

        // Belum login
        if (!userId) {
            const url = request.nextUrl.clone()
            url.pathname = "/auth/sign-in"
            return NextResponse.redirect(url)
        }

        // Role tidak sesuai
        if (!allowedRoles.includes(userRole)) {
            const url = request.nextUrl.clone()
            url.pathname = "/unauthorized"
            return NextResponse.redirect(url)
        }
    }

    return response
}

export const config = {
    matcher: [
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ]
}
