'use client'
import { logout } from "@/lib/actions/auth.action"
import { redirect } from "next/navigation"
import { Button } from "../ui/button"

export default function LogoutButton() {
    const handleLogout = async () => {
        const {success} = await logout()

        if(success) {
            redirect('/auth/sign-in')
        }
    }

    return (
        <Button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
            Logout
        </Button>
    )
}