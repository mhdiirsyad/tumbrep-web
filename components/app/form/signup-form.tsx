'use client'
import { registerMerchant } from "@/lib/actions/auth.action"
import { Button } from "../../ui/button"
import { Input } from "../../ui/input"
import { useActionState, useState } from "react"

export default function SignUpForm() {
    const [state, formAction, isPending] = useActionState(registerMerchant, null)
    return (
      <div className="max-w-md mx-auto mt-20 p-6 border rounded-xl shadow-sm">
        <h1 className="text-2xl font-bold mb-6">Daftar Akun UMKM</h1>
        
        <form action={formAction} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium">Nama Lengkap</label>
            <Input name="name" type="text" required placeholder="Budi Santoso" />
          </div>
          
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input name="email" type="email" required placeholder="budi@email.com" />
          </div>
          
          <div>
            <label className="text-sm font-medium">Password</label>
            <Input name="password" type="password" required minLength={6} />
          </div>

          {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

          <Button type="submit" disabled={isPending}>
            {isPending ? 'Mendaftarkan...' : 'Daftar Sekarang'}
          </Button>
        </form>
      </div>
    )
}