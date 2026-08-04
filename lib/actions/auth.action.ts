'use server'

import { redirect } from "next/navigation"
import { createClient } from "../supabase/server"
import { checkAdmin } from "../auth/check-admin"
import { revalidatePath } from "next/cache"

export async function registerMerchant(_prevState: {error: string} | null, formData: FormData) {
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
        return {
            error: error.message
        }
    }

    redirect('/merchant/dashboard')
}

export async function loginMerchant(
    _prevState: { error: string } | null,
    formData: FormData
) {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    if(!email || !password) {
        return {
            error: 'Email atau password perlu diisi'
        }
    }

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if(error) {
        return {
            error: "Email atau Password tidak sesuai"
        }
    }
    const {isAdmin} = await checkAdmin()
    if(isAdmin) redirect('/admin')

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

export async function updateProfile(
    formData: FormData
): Promise<{ success: boolean; error?: string; message?: string }> {
    try {
        const supabase = await createClient()

        const email = formData.get("email") as string
        const name = formData.get("name") as string
        
        // Validasi field wajib
        if(!email || !name) {
            return {
                success: false,
                error: "Email dan nama harus diisi"
            }
        }

        // Build update object
        type UpdateData = {
            email: string
            current_password: string
            password?: string
            data: {
                full_name: string
            }
        }
        // const updateData: UpdateData = {
        //     email: email,
        //     current_password: oldPassword,
        //     data: {
        //         full_name: name
        //     }
        // }

        // // Tambah password hanya jika diisi
        // if(newPassword) {
        //     updateData.password = newPassword
        // }

        const {error} = await supabase.auth.updateUser({
            email: email,
            data: {
                full_name: name
            }
        })
        // console.log(result)

        if(error) {
            return {
                success: false,
                error: error.message
            }
        }

        revalidatePath('/merchant/profile')
        return {
            success: true,
            message: "Profile berhasil diperbarui"
        }
    } catch (e) {
        const err = e as Error
        return {
            success: false,
            error: err.message
        }
    }
}

export async function updatePassword(formData: FormData) {
        try {
        const supabase = await createClient()

        const newPassword = formData.get("password") as string
        const current_password = formData.get("currentPassword") as string
        

        if(!current_password) {
            return {
                success: false,
                error: "Masukkan password lama Anda"
            }
        }

        // Validasi password baru jika diisi
        if(newPassword) {
            if(newPassword.length < 6) {
                return {
                    success: false,
                    error: "Password minimal 6 karakter"
                }
            }
        }

        const {error} = await supabase.auth.updateUser({
            password: newPassword,
            current_password: current_password
        })

        if(error) {
            return {
                success: false,
                error: error.message
            }
        }

        revalidatePath('/merchant/profile')
        return {
            success: true,
            message: "Password berhasil diperbarui"
        }
    } catch (e) {
        const err = e as Error
        return {
            success: false,
            error: err.message
        }
    }
}