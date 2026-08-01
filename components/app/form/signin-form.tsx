'use client'
import { loginMerchant } from "@/lib/actions/auth.action";
import { useActionState } from "react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function SignInForm() {
    const [state, formAction, isPending] = useActionState(loginMerchant, null);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <Card className="w-sm mx-auto border rounded-xl shadow-sm">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Masuk Akun</CardTitle>
                    <CardDescription>
                        Masukkan Email dan Password untuk masuk ke akun merchant Anda.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form action={formAction} className="flex flex-col gap-4">
                        <div>
                            <label className="text-sm font-medium">Email</label>
                            <Input name="email" type="email" required placeholder="budi@email.com" />
                        </div>

                        <div>
                            <label className="text-sm font-medium">Password</label>
                            <Input name="password" type="password" required minLength={6} />
                        </div>
                        <Link href="/auth/sign-up" className="text-xs text-primary hover:underline">
                            Belum punya akun? Daftar di sini
                        </Link>

                        {state?.error && <p className="text-sm text-red-500">{state.error}</p>}

                        <Button type="submit" disabled={isPending}>
                            {isPending ? 'Masuk...' : 'Masuk Sekarang'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
