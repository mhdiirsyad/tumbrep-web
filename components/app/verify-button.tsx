'use client'
import { Button } from "../ui/button"
import { verifyMerchant } from "@/lib/actions/admin.action"
import { Check } from "lucide-react"
import { toast } from "sonner"

interface VerifyButtonProps {
    storeId: number
    isVerified: boolean
}

export default function VerifyButton({ storeId, isVerified }: VerifyButtonProps) {
    const handleVerifyMerchant = async () => {
        const { success, error } = await verifyMerchant(storeId)
        if (success) {
            toast.success("Merchant berhasil diverifikasi")
        } else {
            toast.error(error ?? "Gagal memverifikasi merchant")
        }
    }

    return (
        <Button onClick={handleVerifyMerchant} disabled={isVerified} className="mt-4">
            <Check className="w-4 h-4 mr-2" />
            {isVerified ? "Terverifikasi" : "Verifikasi Merchant"}
        </Button>
    )
}