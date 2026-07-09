import { createClient } from "@/lib/supabase/server";
import { EmailOtpType } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url)
    console.log(searchParams)
    const token_hash = searchParams.get('token')
    const type = searchParams.get('type') as EmailOtpType | 'signup'
    const next = searchParams.get('next') ?? '/'
    console.log(token_hash, type, next)

    if (token_hash && next) {
        const supabase = await createClient()

        const { error } = await supabase.auth.verifyOtp({
            type,
            token_hash
        }) 
        console.log(error?.message)

        if (!error) {
            redirect(next)
        }
    }

    redirect('/auth/code-error')
}