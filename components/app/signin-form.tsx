'use client'
import { loginMerchant } from "@/lib/actions/auth.action";
import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

export default function SignInForm() {
    const [error, setError] = useState<string | null>(null);
    const [isPending, setIsPending] = useState(false);

    async function handleSubmit(formData: FormData) {
        setIsPending(true);
        setError(null);

        const result = await loginMerchant(formData);

        if (result.error) {
            setError(result.error);
            setIsPending(false);
        }
        setIsPending(false);
    }
    return (
        <div className="max-w-md mx-auto mt-20 p-6 border rounded-xl shadow-sm">
            <h1 className="text-2xl font-bold mb-6">Masuk Akun</h1>

            <form action={handleSubmit} className="flex flex-col gap-4">
                <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" required placeholder="budi@email.com" />
                </div>

                <div>
                    <label className="text-sm font-medium">Password</label>
                    <Input name="password" type="password" required minLength={6} />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button type="submit" disabled={isPending}>
                    {isPending ? 'Masuk...' : 'Masuk Sekarang'}
                </Button>
            </form>
        </div>
    )
}