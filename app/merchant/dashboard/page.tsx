import StatisticCard from "@/components/app/statistic-card"
import ProductCard from "@/components/merchant/product-card"
import StoreForm from "@/components/merchant/store-form"
import { getMerchantProducts } from "@/lib/actions/product.action"
import { checkUserStore } from "@/lib/actions/store.action"
import { ArrowRight, Box, Clock, PackageOpen } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"

export default async function MerchantDashboardPage() {
    const { isAuth, user, store } = await checkUserStore()
    const { data: products } = await getMerchantProducts() // Ambil data produk untuk statistik (jika diperlukan)
    if (!isAuth) {
        redirect('/auth/sign-in')
    }

    const totalProducts = products.length


    if (!store) {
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

    if (store && !store.is_verified) {
        return (
            <div className="max-w-3xl mx-auto py-10 text-center">
                <Clock size={64} className="mx-auto text-secondary" />
                <h1 className="text-3xl font-bold">Toko Anda Sedang Diverifikasi</h1>
                <p className="text-muted-foreground mt-2">
                    Terima kasih telah mendaftar. Tim kami sedang meninjau informasi toko Anda. Proses verifikasi biasanya memakan waktu 1-3 hari kerja. Anda akan menerima notifikasi melalui email atau WhatsApp setelah verifikasi selesai.
                </p>
            </div>
        )
    }

    return (
        <div className="container mx-auto">
            <div>
                <h1 className="text-2xl font-bold">Selamat Datang, {user?.user_metadata?.full_name || 'Merchant'}!</h1>
                <p className="text-muted-foreground mt-1">Kelola toko dan produk Anda dengan mudah melalui dashboard ini.</p>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                <StatisticCard
                    title={{ label: "Katalog Aktif", style: "text-primary" }}
                    value={totalProducts}
                    icon={<Box className="w-8 h-8 text-primary" />}
                    style="border-primary bg-primary/10"
                />
                <StatisticCard
                    title={{ label: "Katalog Nonaktif", style: "text-error" }}
                    value={totalProducts}
                    icon={<Box className="w-8 h-8 text-error" />}
                    style="border-error bg-error/10"
                />
            </div>
            <div>
                <div className="flex items-center justify-between mt-8 mb-4">
                    <h2 className="text-2xl font-bold mt-4 mb-4">Produk Terbaru</h2>
                    <Link href="/merchant/catalog" className="text-sm text-primary hover:underline flex items-center gap-1">
                        Lihat Semua Produk
                        <ArrowRight className="w-4 h-4 inline-block ml-1" />
                    </Link>
                </div>
                {products.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-dashed border-gray-300 text-center">
                        <PackageOpen className="w-16 h-16 text-gray-300 mb-4" />
                        <h3 className="text-lg font-semibold">Belum ada produk</h3>
                        <p className="text-gray-500 max-w-sm mt-2 mb-6">
                            Toko Anda masih kosong. Ayo mulai unggah foto produk dan tarik minat pembeli!
                        </p>
                    </div>
                ) : (
                    /* Grid Produk menggunakan Card Style */
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.slice(0,5).map((product) => (
                            <ProductCard product={product} key={product.id} isAuth={true} role="merchant" />
                            // <Link href={`/merchant/catalog/${product.id}`} key={product.id}>
                            // </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}