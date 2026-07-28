'use client'
import { loginMerchant } from "@/lib/actions/auth.action";
import { useActionState } from "react";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";

export default function SignInForm() {
    const [state, formAction, isPending] = useActionState(loginMerchant, null);

    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded-xl shadow-sm">
            <h1 className="text-2xl font-bold mb-6">Masuk Akun</h1>

            <form action={formAction} className="flex flex-col gap-4">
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
                    {isPending ? 'Masuk...' : 'Masuk Sekarang'}
                </Button>
            </form>
        </div>
    )
}
