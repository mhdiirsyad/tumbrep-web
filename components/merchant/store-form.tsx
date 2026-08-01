'use client'
import { useActionState, useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import LocationPicker from "./location-picker";
import { Button } from "../ui/button";
import { createStore } from "@/lib/actions/store.action";
import { toast } from "sonner";
import { FILE_SIZE } from "@/lib/constants/file-size";

export default function StoreForm({ userId }: { userId: string }) {
    const [coordinates, setCoordinates] = useState({ lng: 0, lat: 0 })
    const [fileError, setFileError] = useState<string | null>(null)

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > FILE_SIZE) {
                setFileError('Ukuran file terlalu besar, maksimal 1 MB')
            } else {
                setFileError(null)
            }
        }
    }

    const [, formAction, isPending] = useActionState(
        async (_prev: void, formData: FormData) => {
            if (fileError) return;
            const result = await createStore(formData)
            if (result.error) {
                toast.error(result.error, { position: 'top-right' })
            } else {
                toast.success('Toko berhasil dibuat! Silakan tunggu verifikasi dari admin.', { position: 'top-right' })
            }
        },
        undefined
    )

    return (
        <form action={formAction} className="bg-white p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium">Nama Toko / Usaha</label>
                    <Input name="name" required placeholder="Cth: Warung Makan Bu Siti" />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium">Nomor WhatsApp Aktif</label>
                    <Input name="whatsapp" required placeholder="081234567890" type="number" />
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Deskripsi Singkat Usaha</label>
                <Textarea name="description" placeholder="Menjual berbagai macam..." rows={3} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Logo Toko</label>
                <Input type="file" name="logo" accept="image/*" required
                    className={`cursor-pointer ${fileError ? 'border-red-500' : ''}`}
                    onChange={handleFileChange} />
                {fileError ? (<p className="text-xs text-red-500">{fileError}</p>
                ) : (
                    <p className="text-xs text-muted-foreground">
                        Ukuran gambar maksimal 1 MB, Format: JPG, PNG. Disarankan menggunakan gambar persegi agar tampil optimal.
                    </p>
                )
                }
            </div>

            {/* Komponen Peta Interaktif */}
            <LocationPicker
                onLocationChange={(lng, lat) => setCoordinates({ lng, lat })}
            />

            {/* Input tersembunyi untuk membawa state koordinat ke FormData */}
            <input type="hidden" name="latitude" value={coordinates.lat} />
            <input type="hidden" name="longitude" value={coordinates.lng} />

            <Button type="submit" disabled={isPending} className="w-full mt-4">
                {isPending ? 'Menyimpan...' : 'Simpan dan Buka Toko'}
            </Button>
        </form>
    )
}