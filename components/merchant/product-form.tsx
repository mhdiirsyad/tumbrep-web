'use client'

import { addProduct, updateProduct } from "@/lib/actions/product.action";
import { Product } from "@/lib/db/schema/product";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChangeEvent, useActionState, useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { toast } from "sonner";
import { FILE_SIZE } from "@/lib/constants/file-size";

type ProductFormProps = {
    storeId: number;
    product?: Product; // ada = mode edit, tidak ada = mode tambah
}

export default function AddProductForm({ storeId, product }: ProductFormProps) {
    const router = useRouter();
    const isEdit = !!product;
    const [fileError, setFileError] = useState<string | null>(null);
    // Mode edit: preview awal pakai gambar lama dari DB
    const [imagePreview, setImagePreview] = useState<string | null>(product?.imageUrl ?? null);
    const [error, setError] = useState<string | null>(null);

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
        // Reset input file value agar user bisa pilih ulang
        const fileInput = document.getElementById('product-image-input') as HTMLInputElement
        if (fileInput) fileInput.value = ''
    }

    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            if (fileError) return;
            setError(null)

            const result = isEdit
                ? await updateProduct(product.id, formData)
                : await addProduct(formData, storeId)

            if (result.error) {
                setError(result.error)
                toast.error(result.error, { position: 'top-right' })
            } else {
                router.push('/merchant/catalog')
                toast.success(isEdit ? 'Produk berhasil diperbarui' : 'Produk berhasil ditambahkan', { position: 'top-right' })
                router.refresh()
            }
        },
        undefined
    )

    // async function handleSubmit(formData: FormData) {
    //     if (fileError) return;
    //     setIsSubmitting(true)
    //     setError(null)

    //     const result = isEdit
    //         ? await updateProduct(product.id, formData)
    //         : await addProduct(formData, storeId)

    //     if (result.error) {
    //         setError(result.error)
    //         toast.error(result.error, { position: 'top-right' })
    //     } else {
    //         router.push('/merchant/catalog')
    //         toast.success(isEdit ? 'Produk berhasil diperbarui' : 'Produk berhasil ditambahkan', { position: 'top-right' })
    //         router.refresh()
    //     }
    //     setIsSubmitting(false)
    // }

    return (
        <form action={formAction} className="bg-white p-5 md:p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            {error && <p className="text-sm text-red-500 font-medium">{error}</p>}

            {/* Area Upload & Preview Gambar */}
            <div className="flex flex-col gap-3">
                <label className="text-sm font-medium">Foto Produk {!isEdit && <span className="text-red-500">*</span>}</label>

                {/* Input file tetap ada di DOM tapi hidden agar ter-submit.
                    Mode edit: tidak required, gambar lama tetap dipakai jika tidak diganti */}
                <Input
                    type="file"
                    name="image"
                    accept="image/png, image/jpeg, image/jpg, image/webp"
                    required={!isEdit}
                    onChange={handleFileChange}
                    className="hidden"
                    id="product-image-input"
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
                    <label htmlFor="product-image-input" className="relative w-full h-48 border-2 border-dashed rounded-xl border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                        <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Ketuk untuk pilih foto</span>
                        <span className="text-xs text-gray-400 mt-1">Maks. 1MB (JPG/PNG/WebP)</span>
                    </label>
                )}

                {fileError && <p className="text-xs text-red-500 font-medium">{fileError}</p>}
            </div>

            {/* Input Teks */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Nama Produk <span className="text-red-500">*</span></label>
                <Input name="name" required placeholder="Cth: Kripik Singkong Balado" defaultValue={product?.name} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Harga (Rp) <span className="text-red-500">*</span></label>
                {/* inputMode="numeric" memaksa keyboard angka muncul di HP */}
                <Input name="price" type="number" required placeholder="15000" inputMode="numeric" defaultValue={product?.price} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Deskripsi Lengkap</label>
                <Textarea name="description" placeholder="Jelaskan detail rasa, ukuran, atau bahan produk..." rows={4} defaultValue={product?.description ?? ''} />
            </div>

            <Button type="submit" disabled={isPending || !!fileError} className="w-full mt-2 py-6 text-md">
                {isPending ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Simpan Produk')}
            </Button>
        </form>
    )
}
