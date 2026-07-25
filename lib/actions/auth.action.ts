'use server'

import { redirect } from "next/navigation"
import { createClient } from "../supabase/server"
import { checkAdmin } from "../auth/check-admin"

export async function registerMerchant(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const name = formData.get('name') as string
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'

    if(!email || !password) {
        return {
            error: 'Email atau password perlu diisi'
        }
    }

    console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    console.log("Mencoba mendaftarkan:", email);

    const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            emailRedirectTo: `${siteUrl}/auth/confirm`,
            data: {
                full_name: name
            },
        },
    })

    if(error) {
        console.log('test error', error)
        return {
            error: error.message
        }
    }

    redirect('/merchant/dashboard')
}

export async function loginMerchant(formData: FormData) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if(!email || !password) {
        return {
            error: 'Email atau password perlu diisi'
        }
    }

    console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_URL);
    console.log("URL:", process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
    console.log("Mencoba mendaftarkan:", email);

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if(error) {
        console.log('test error', error)
        return {
            error: error.message
        }
    }
    const isAdmin = await checkAdmin()
    if(isAdmin) redirect('/admin/article')

    redirect('/merchant/dashboard')
}

export async function logout() {
    const supabase = await createClient()

    const { error } = await supabase.auth.signOut()
    if(!error) {
        return {success: true, isAuth: false}
    }
    return {success: false, error: error.message}
}