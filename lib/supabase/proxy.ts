import { createServerClient } from "@supabase/ssr";
import { NextRequest, NextResponse } from "next/server";

export async function updateSession(request: NextRequest) {
    let supabaseResponse = NextResponse.next({
        request
    })

    const supabase = createServerClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
        {
            cookies: {
                getAll() {
                    return request.cookies.getAll()
                },
                setAll(cookiesToSet, headers) {
                    cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
                    supabaseResponse = NextResponse.next({
                        request,
                    })
                    cookiesToSet.forEach(({ name, value, options }) =>
                        supabaseResponse.cookies.set(name, value, options)
                    )
                    Object.entries(headers).forEach(([key, value]) =>
                        supabaseResponse.headers.set(key, value)
                    )
                },
            },
        }
    )

    const { data } = await supabase.auth.getClaims()
    const authUser = data?.claims

    // Set user ID + role header jika login.
    // Role dibaca dari claim `user_role` di JWT (di-inject oleh
    // custom_access_token_hook dari public.user) — tanpa query DB.
    if (authUser?.sub) {
        supabaseResponse.headers.set("X-User-ID", authUser.sub)
        // Token lama (sebelum hook aktif) belum punya claim -> fallback merchant.
        supabaseResponse.headers.set("X-User-Role", (authUser.user_role as string) ?? "merchant")
    } else {
        // Guest/tidak login
        supabaseResponse.headers.set("X-User-Role", "guest")
    }

    // Catatan: tidak ada redirect global di sini.
    // Halaman public boleh diakses tanpa login; proteksi per-route
    // (/admin, /merchant) ditangani PROTECTED_ROUTES di proxy.ts.

    return supabaseResponse
}
