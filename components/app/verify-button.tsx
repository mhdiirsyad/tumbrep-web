'use client'
import { Button } from "../ui/button"
import { verifyMerchant } from "@/lib/actions/admin.action"
import { Check } from "lucide-react"
import { useTransition } from "react"
import { toast } from "sonner"

interface VerifyButtonProps {
    storeId: number
    isVerified: boolean
}

export default function VerifyButton({ storeId, isVerified }: VerifyButtonProps) {
    const [isPending, startTransition] = useTransition()
    const handleVerifyMerchant = async () => {
        startTransition(async () => {
            const { success, error } = await verifyMerchant(storeId)
            if (success) {
                toast.success("Merchant berhasil diverifikasi", {position: "top-center"})
            } else {
                toast.error(error ?? "Gagal memverifikasi merchant", {position: "top-center"})
            }
        })
    }

    return (
        <Button onClick={handleVerifyMerchant} disabled={isVerified || isPending} className="mt-4">
            <Check className="w-4 h-4 mr-2" />
            {isPending ? "Memverifikasi..." : isVerified ? "Terverifikasi" : "Verifikasi Merchant"}
        </Button>
    )
}