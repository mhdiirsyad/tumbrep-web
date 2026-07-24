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

    // Set user ID header jika login
    if (authUser?.sub) {
        supabaseResponse.headers.set("X-User-ID", authUser.sub)

        try {
            // Query role dari public.user table
            const { data: userData, error } = await supabase
                .from("user")
                .select("role")
                .eq("id", authUser.sub)
                .single()

            if (!error && userData?.role) {
                supabaseResponse.headers.set("X-User-Role", userData.role)
                console.log(`[Auth] User ${authUser.sub} role: ${userData.role}`)
            } else {
                // Default ke merchant jika query gagal
                supabaseResponse.headers.set("X-User-Role", "merchant")
                console.log(`[Auth] User ${authUser.sub} role query failed, defaulting to merchant`)
            }
        } catch (err) {
            console.error("[Auth] Error fetching user role:", err)
            supabaseResponse.headers.set("X-User-Role", "merchant")
        }
    } else {
        // Guest/tidak login
        supabaseResponse.headers.set("X-User-Role", "guest")
    }

    // Redirect unauth ke auth/sign-in (kecuali sudah di route auth)
    if (!authUser && !request.nextUrl.pathname.startsWith('/auth')) {
        const url = request.nextUrl.clone()
        url.pathname = '/auth/sign-in'
        return NextResponse.redirect(url)
    }

    return supabaseResponse
}
