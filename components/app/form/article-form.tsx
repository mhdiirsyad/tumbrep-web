'use client'

import { addArticle, updateArticle } from "@/lib/actions/article.action"
import { Article } from "@/lib/db/schema/article"
import { ImagePlus, X } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ChangeEvent, useActionState, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { FILE_SIZE } from "@/lib/constants/file-size"

type ArticleFormProps = {
    article?: Article // ada = mode edit, tidak ada = mode tambah
}

export default function ArticleForm({ article }: ArticleFormProps) {
    const router = useRouter()
    const isEdit = !!article
    const [fileError, setFileError] = useState<string | null>(null)
    // Mode edit: preview awal pakai thumbnail lama dari DB
    const [imagePreview, setImagePreview] = useState<string | null>(article?.thumbnailUrl ?? null)

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > FILE_SIZE) {
                setFileError('Ukuran file terlalu besar. Maksimal 1MB.')
                setImagePreview(null)
            } else {
                setFileError(null)
                setImagePreview(URL.createObjectURL(file))
            }
        }
    }

    const clearImage = () => {
        setImagePreview(null)
        setFileError(null)
        const fileInput = document.getElementById('article-thumbnail-input') as HTMLInputElement
        if (fileInput) fileInput.value = ''
    }

    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            if (fileError) return

            const result = isEdit
                ? await updateArticle(article.id, formData)
                : await addArticle(formData)

            if (result.error) {
                toast.error(result.error, { position: 'top-right' })
            } else {
                toast.success(isEdit ? 'Artikel berhasil diperbarui' : 'Artikel berhasil ditambahkan', { position: 'top-right' })
                router.push('/admin/article')
                router.refresh()
            }
        },
        undefined
    )

    return (
        <form action={formAction} className="bg-white p-5 md:p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            {/* Area Upload & Preview Thumbnail (opsional) */}
            <div className="flex flex-col gap-3">
                <label className="text-sm font-medium">Thumbnail Artikel</label>

                <Input
                    type="file"
                    name="thumbnail"
                    accept="image/png, image/jpeg, image/jpg, image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                    id="article-thumbnail-input"
                />

                {imagePreview ? (
                    <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden border">
                        <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                        <button
                            type="button"
                            onClick={clearImage}
                            className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm text-red-600 rounded-full hover:bg-white transition-colors shadow-sm"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                ) : (
                    <label htmlFor="article-thumbnail-input" className="relative w-full h-48 border-2 border-dashed rounded-xl border-gray-300 hover:border-primary hover:bg-surface-container-low transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                        <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Ketuk untuk pilih foto (opsional)</span>
                        <span className="text-xs text-gray-400 mt-1">Maks. 1MB (JPG/PNG/WebP)</span>
                    </label>
                )}

                {fileError && <p className="text-xs text-red-500 font-medium">{fileError}</p>}
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Judul Artikel <span className="text-red-500">*</span></label>
                <Input name="title" required placeholder="Cth: Musyawarah Perencanaan Pembangunan Desa" defaultValue={article?.title} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Penulis <span className="text-red-500">*</span></label>
                <Input name="author" required placeholder="Cth: Admin Desa" defaultValue={article?.author} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Isi Artikel <span className="text-red-500">*</span></label>
                <Textarea name="content" required placeholder="Tulis isi berita di sini..." rows={10} defaultValue={article?.content} />
            </div>

            <Button type="submit" disabled={isPending || !!fileError} className="w-full mt-2 py-6 text-md">
                {isPending ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Terbitkan Artikel')}
            </Button>
        </form>
    )
}
