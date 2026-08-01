'use client'
import { logout } from "@/lib/actions/auth.action"
import { redirect } from "next/navigation"
import { Button } from "../ui/button"
import { useTransition } from "react"

export default function LogoutButton() {
    const [isPending, startTransition] = useTransition()
    const handleLogout = async () => {
        startTransition(async () => {
            const { success } = await logout()

            if (success) {
                redirect('/auth/sign-in')
            }
        })
    }

    return (
        <Button onClick={handleLogout} disabled={isPending} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
            {isPending ? "Keluar..." : "Keluar"}
        </Button>
    )
}