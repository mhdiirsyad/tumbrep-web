import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getPotensiBySlug } from "@/lib/actions/potensi.action"
import Image from "next/image"

export default async function DetailPotensiPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const { data } = await getPotensiBySlug(slug)

    if (!data) {
        return (
            <div className="flex flex-col items-center justify-center h-full">
                <h1 className="text-2xl font-bold mb-4">Potensi tidak ditemukan</h1>
                <p className="text-gray-600">Maaf, potensi yang Anda cari tidak tersedia.</p>
            </div>
        )
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-lg font-semibold">{data.title}</CardTitle>
            </CardHeader>
            <CardContent>
                {data.img_url ? (
                    <Image src={data.img_url} alt={data.title} width={800} height={450} />
                ) : null}
                <p>{data.description}</p>
            </CardContent>
        </Card>
    )
}