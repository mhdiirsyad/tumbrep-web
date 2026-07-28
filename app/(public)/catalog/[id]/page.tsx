import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import PublicDetailProductSkeleton from "@/components/public/public-detail-product-skeleton"
import { getPublicProduct } from "@/lib/actions/product.action"
import { formatWhatsapp } from "@/lib/utils/format-whatsapp"
import { ChevronLeft, MapPin, MessageCircle, Store } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"

export const metadata = {
    title: "Tumbrep | Katalog Produk",
    description: "Katalog produk UMKM Desa Tumbrep",
}

export default async function PublicDetailProductPage(
    {params} : {params: Promise<{id: string}>}
) {
    return (
        <Suspense fallback={<PublicDetailProductSkeleton />}>
            <PublicDetailProductContent params={params} />
        </Suspense>
    )
}

async function PublicDetailProductContent(
    {params} : {params: Promise<{id: string}>}
) {
    const { id } = await params
    const productId = Number(id)

    if((isNaN(productId) || productId <= 0)) {
        notFound()
    }

    const result = await getPublicProduct(productId)
    if(!result?.success || !result.product) notFound()
    const {product, store} = result.product

    const waNumber = formatWhatsapp(store.whatsapp)
    const textMessage = `Halo admin ${store.name}, saya tertarik dengan produk *${product.name}* (Harga: Rp ${product.price.toLocaleString('id-ID')}). Apakah barang ini masih tersedia?`;
    const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(textMessage)}`;
    return (
        <div className="max-w-full py-8 md:mx-auto md:px-8">
            {/* Navigasi Kembali */}
            <Link href="/catalog" className="inline-flex items-center text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors ml-4">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Kembali ke Katalog
            </Link>

            <div className="bg-white border shadow-sm overflow-hidden flex flex-col md:flex-row">
                {/* Kolom Gambar Produk */}
                <div className="md:w-1/2 relative h-72 md:h-auto bg-gray-100">
                    <Skeleton className="w-full h-full" />
                    <Image 
                        src={product.imageUrl} 
                        alt={product.name} 
                        fill 
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                        priority // Memprioritaskan loading gambar utama untuk SEO/LCP
                    />
                </div>

                {/* Kolom Detail & Transaksi */}
                <div className="md:w-1/2 p-6 md:p-8 flex flex-col">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
                    {product.name}
                </h1>
                <p className="text-3xl font-bold text-blue-600 mt-4">
                    Rp {product.price.toLocaleString('id-ID')}
                </p>

                <div className="mt-6">
                    <Accordion type="single" collapsible className="w-full">
                        <AccordionItem value="description">
                            <AccordionTrigger className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-2">
                                Deskripsi Produk
                            </AccordionTrigger>
                            <AccordionContent>
                                <p className="text-gray-600 text-sm md:text-base leading-relaxed whitespace-pre-line">
                                    {product.description || 'Tidak ada deskripsi detail untuk produk ini.'}
                                </p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>

                <Separator className="my-6 border-gray-200" />

                {/* Profil Singkat Toko */}
                <div className="flex flex-col gap-3 mb-8">
                    <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
                    Informasi Penjual
                    </h3>
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border">
                    <div className="w-12 h-12 relative rounded-full overflow-hidden bg-gray-200 shrink-0">
                        {store.profile ? (
                        <Image src={store.profile} alt={store.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" />
                        ) : (
                        <Store className="w-6 h-6 m-auto mt-3 text-gray-400" />
                        )}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-gray-900">{store.name}</span>
                        <span className="text-xs text-gray-500 flex items-center mt-1">
                        <MapPin className="w-3 h-3 mr-1" />
                        UMKM Desa
                        </span>
                    </div>
                    </div>
                </div>

                {/* Tombol CTA Utama (WhatsApp) */}
                <div className="mt-auto">
                    <a href={waLink} target="_blank" rel="noopener noreferrer" className="block">
                    <Button size="lg" className="w-full bg-[#25D366] hover:bg-[#1ebd5a] text-white flex items-center justify-center py-6 text-base font-bold shadow-md hover:shadow-lg transition-all">
                        <MessageCircle className="w-5 h-5 mr-2" />
                        Pesan via WhatsApp
                    </Button>
                    </a>
                    <p className="text-center text-xs text-gray-400 mt-3">
                    Transaksi dilakukan langsung antara Anda dan penjual.
                    </p>
                </div>
                </div>
            </div>
        </div>
    )
}