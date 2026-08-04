import PotensiForm from "@/components/app/form/potensi-form"
import { getPotensiBySlug } from "@/lib/actions/potensi.action"

export default async function EditPotensiPage({params}: {params: Promise<{slug: string}>}) {
    const {slug} = await params
    const {success, data: potensi} = await getPotensiBySlug(slug)

    return (
        <div className="container mx-auto px-4 pb-4">
            {success && potensi ? (
                <PotensiForm initialPotensi={potensi}/>
            ) : (
                <p className="text-gray-500">Potensi {slug} tidak ditemukan</p>
            )}
        </div>
    )
}