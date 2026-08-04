'use client'

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText, InputGroupTextarea } from "@/components/ui/input-group";
import { addPotensi, updatePotensi } from "@/lib/actions/potensi.action";
import { FILE_SIZE } from "@/lib/constants/file-size";
import { Potensi } from "@/lib/db/schema";
import { BookType, ImagePlus, TextAlignJustify, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChangeEvent, useActionState, useState } from "react";
import { toast } from "sonner";

export default function PotensiForm({ initialPotensi }: { initialPotensi?: Potensi }) {
    const router = useRouter()
    const isEdit = !!initialPotensi
    const [fileError, setFileError] = useState<string | null>(null)
    // Mode edit: preview awal pakai thumbnail lama dari DB
    const [imagePreview, setImagePreview] = useState<string | null>(initialPotensi?.img_url ?? null)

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
            const { success, error } = isEdit ?
                await updatePotensi(initialPotensi!.slug, formData) :
                await addPotensi(formData)

            if (success) {
                toast.success(isEdit ? 'Potensi berhasil diperbarui' : 'Potensi berhasil ditambahkan', { position: 'top-right' })
                router.back()
            } else {
                clearImage()
                toast.error(error || 'Terjadi kesalahan saat menyimpan potensi', { position: 'top-right' })
            }
        },
        undefined
    )
    return (
        <Card className="w-full max-w-lg mx-auto p-6">
            <form action={formAction}>
                <FieldGroup>
                    <FieldSet>
                        <FieldLegend className="text-lg font-semibold">Tambah Potensi Baru</FieldLegend>
                        <FieldGroup>
                            <Field>
                                <FieldLabel htmlFor="image">Gambar Potensi</FieldLabel>
                                <Input
                                    type="file"
                                    id="image"
                                    name="image"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                                {imagePreview ? (
                                    <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden border">
                                        <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                                        <Button
                                            type="button"
                                            onClick={clearImage}
                                            className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm text-red-600 rounded-full hover:bg-white transition-colors shadow-sm"
                                        >
                                            <X className="w-5 h-5" />
                                        </Button>
                                    </div>
                                ) : (
                                    <FieldLabel htmlFor="image" className="relative w-full h-48 border-2 border-dashed rounded-xl border-gray-300 hover:border-primary hover:bg-surface-container-low transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                                        <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                                        <span className="text-sm text-gray-500 font-medium">Ketuk untuk pilih foto</span>
                                        <span className="text-xs text-gray-400 mt-1">Maks. 1MB (JPG/PNG/WebP)</span>
                                    </FieldLabel>
                                )}
                                {fileError && <FieldDescription className="text-red-500">{fileError}</FieldDescription>}
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="title">Judul Potensi</FieldLabel>
                                <InputGroup>
                                    <InputGroupInput
                                        type="text"
                                        id="title"
                                        name="title"
                                        placeholder="Judul Potensi"
                                        defaultValue={initialPotensi?.title}
                                        minLength={1}
                                    />
                                    <InputGroupAddon>
                                        <BookType className="w-5 h-5" />
                                    </InputGroupAddon>
                                </InputGroup>
                                <FieldDescription>Masukkan judul potensi baru Anda.</FieldDescription>
                            </Field>
                            <Field>
                                <FieldLabel htmlFor="description">Deskripsi Potensi</FieldLabel>
                                <InputGroup>
                                    <InputGroupTextarea
                                        id="description"
                                        name="description"
                                        placeholder="Deskripsi Potensi"
                                        defaultValue={initialPotensi?.description}
                                        minLength={1}
                                    />
                                    <InputGroupAddon align="block-start">
                                        <TextAlignJustify className="w-5 h-5" />
                                        <InputGroupText>Deskripsi</InputGroupText>
                                    </InputGroupAddon>
                                </InputGroup>
                                <FieldDescription>Masukkan deskripsi potensi baru Anda.</FieldDescription>
                            </Field>
                        </FieldGroup>
                    </FieldSet>
                    <Field orientation={"horizontal"}>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? "Menyimpan..." : "Simpan"}
                        </Button>
                        <Button variant="outline">
                            <Link href="/admin/potensi">
                                Kembali
                            </Link>
                        </Button>
                    </Field>
                </FieldGroup>
            </form>
        </Card>
    )
}