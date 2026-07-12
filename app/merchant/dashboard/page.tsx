import StoreForm from "@/components/merchant/store-form"
import { checkUserStore } from "@/lib/actions/store.action"
import { redirect } from "next/navigation"

export default async function MerchantDashboardPage() {
    const { isAuth, user, store } = await checkUserStore()
    if(!isAuth) {
        redirect('/auth/sign-in')
    }

    if(!store) {
        return (
            <div className="max-w-3xl mx-auto py-10">
                <div className="mb-8 text-center">
                <h1 className="text-3xl font-bold">Selamat Datang di Portal UMKM Desa!</h1>
                <p className="text-muted-foreground mt-2">
                    Sebelum mulai berjualan, mari lengkapi profil usaha Anda terlebih dahulu.
                </p>
                </div>
                
                {/* Render Form Pendaftaran Toko */}
                <StoreForm userId={user!.id} />
            </div>
        )
    }
    return (
        <h1>Dashboard</h1>
    )
}