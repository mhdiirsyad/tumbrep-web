'use client'

import { addDestination, updateDestination } from "@/lib/actions/destination.action"
import { Destination } from "@/lib/db/schema/destination"
import { MapMarker } from "@/lib/db/schema/map-marker"
import { ImagePlus, X } from "lucide-react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ChangeEvent, useActionState, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import LocationPicker from "@/components/merchant/location-picker"
import { FILE_SIZE } from "@/lib/constants/file-size"

type DestinationFormProps = {
    destination?: Destination & { location: MapMarker | null } // ada = mode edit
}

export default function DestinationForm({ destination }: DestinationFormProps) {
    const router = useRouter()
    const isEdit = !!destination
    const [fileError, setFileError] = useState<string | null>(null)
    const [imagePreview, setImagePreview] = useState<string | null>(destination?.imageUrl ?? null)
    const [coordinates, setCoordinates] = useState({ lng: 0, lat: 0 })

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
        const fileInput = document.getElementById('destination-image-input') as HTMLInputElement
        if (fileInput) fileInput.value = ''
    }

    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            if (fileError) return

            const result = isEdit
                ? await updateDestination(destination.id, formData)
                : await addDestination(formData)

            if (result.error) {
                toast.error(result.error, { position: 'top-right' })
            } else {
                toast.success(isEdit ? 'Destinasi berhasil diperbarui' : 'Destinasi berhasil ditambahkan', { position: 'top-right' })
                router.push('/admin/destination')
                router.refresh()
            }
        },
        undefined
    )


    return (
        <form action={formAction} className="bg-white p-5 md:p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            {/* Area Upload & Preview Gambar (opsional) */}
            <div className="flex flex-col gap-3">
                <label className="text-sm font-medium">Foto Destinasi</label>

                <Input
                    type="file"
                    name="image"
                    accept="image/png, image/jpeg, image/jpg, image/webp"
                    onChange={handleFileChange}
                    className="hidden"
                    id="destination-image-input"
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
                    <label htmlFor="destination-image-input" className="relative w-full h-48 border-2 border-dashed rounded-xl border-gray-300 hover:border-primary hover:bg-surface-container-low transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden">
                        <ImagePlus className="w-8 h-8 text-gray-400 mb-2" />
                        <span className="text-sm text-gray-500 font-medium">Ketuk untuk pilih foto (opsional)</span>
                        <span className="text-xs text-gray-400 mt-1">Maks. 1MB (JPG/PNG/WebP)</span>
                    </label>
                )}

                {fileError && <p className="text-xs text-red-500 font-medium">{fileError}</p>}
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Nama Destinasi <span className="text-red-500">*</span></label>
                <Input name="name" required placeholder="Cth: Air Terjun Banyu Bening" defaultValue={destination?.name} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Deskripsi <span className="text-red-500">*</span></label>
                <Textarea name="description" required placeholder="Jelaskan daya tarik destinasi ini..." rows={5} defaultValue={destination?.description} />
            </div>

            {/* Titik lokasi di peta — mode edit mulai dari marker lama */}
            <LocationPicker
                label="Titik Lokasi Destinasi"
                initialLng={destination?.location?.long}
                initialLat={destination?.location?.lat}
                onLocationChange={(lng, lat) => setCoordinates({ lng, lat })}
            />

            {/* Hidden input untuk membawa koordinat ke FormData */}
            <input type="hidden" name="latitude" value={coordinates.lat} />
            <input type="hidden" name="longitude" value={coordinates.lng} />

            <Button type="submit" disabled={isPending || !!fileError} className="w-full mt-2 py-6 text-md">
                {isPending ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Simpan Destinasi')}
            </Button>
        </form>
    )
}
