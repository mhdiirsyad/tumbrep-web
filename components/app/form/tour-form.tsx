'use client'

import { addTourPackage, editTourPackage } from "@/lib/actions/tour-dest.action"
import { Destination } from "@/lib/db/schema/destination"
import { TourWithDests } from "@/components/app/tour-card"
import { MapPin } from "lucide-react"
import { useRouter } from "next/navigation"
import { useActionState, useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type TourFormProps = {
    destinations: Destination[]
    tour?: TourWithDests // ada = mode edit, tidak ada = mode tambah
}

export default function TourForm({ destinations, tour }: TourFormProps) {
    const router = useRouter()
    const isEdit = !!tour
    // Destinasi terpilih (multi): mode edit diisi dari relasi lama
    const [selectedDests, setSelectedDests] = useState<number[]>(
        tour?.tourDests.map((td) => td.destId) ?? []
    )

    const toggleDest = (id: number) => {
        setSelectedDests((prev) =>
            prev.includes(id) ? prev.filter((d) => d !== id) : [...prev, id]
        )
    }

    const [, formAction, isSubmitting] = useActionState(
        async (_prev: void, formData: FormData) => {
            if (selectedDests.length === 0) {
                toast.error('Pilih minimal satu destinasi', { position: 'top-right' })
                return
            }

            const result = isEdit
                ? await editTourPackage(tour.id, formData)
                : await addTourPackage(formData)

            if (result.error) {
                toast.error(result.error, { position: 'top-right' })
            } else {
                toast.success(isEdit ? 'Paket wisata berhasil diperbarui' : 'Paket wisata berhasil ditambahkan', { position: 'top-right' })
                router.push('/admin/tour')
                router.refresh()
            }
        },
        undefined
    )

    return (
        <form action={formAction} className="bg-white p-5 md:p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Nama Paket <span className="text-red-500">*</span></label>
                <Input name="name" required placeholder="Cth: Paket Jelajah Alam Desa" defaultValue={tour?.name} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Harga (Rp) <span className="text-red-500">*</span></label>
                <Input name="price" type="number" required placeholder="150000" inputMode="numeric" defaultValue={tour?.price} />
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Deskripsi <span className="text-red-500">*</span></label>
                <Textarea name="description" required placeholder="Jelaskan rincian paket wisata ini..." rows={4} defaultValue={tour?.description} />
            </div>

            {/* Pilihan destinasi (multi) — hidden input agar ikut ter-submit di FormData */}
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Destinasi <span className="text-red-500">*</span></label>
                {destinations.length === 0 ? (
                    <p className="text-sm text-gray-500">Belum ada destinasi. Tambahkan destinasi terlebih dahulu.</p>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {destinations.map((dest) => {
                            const isSelected = selectedDests.includes(dest.id)
                            return (
                                <button
                                    key={dest.id}
                                    type="button"
                                    onClick={() => toggleDest(dest.id)}
                                    className={cn(
                                        "flex items-center gap-1 px-3 py-2 rounded-full border text-sm transition-colors",
                                        isSelected
                                            ? "bg-primary text-on-primary border-primary"
                                            : "bg-surface text-on-surface-variant border-outline-variant hover:border-primary"
                                    )}
                                >
                                    <MapPin className="w-4 h-4" />
                                    {dest.name}
                                </button>
                            )
                        })}
                    </div>
                )}
                {selectedDests.map((id) => (
                    <input key={id} type="hidden" name="destination" value={id} />
                ))}
            </div>

            <Button type="submit" disabled={isSubmitting || destinations.length === 0} className="w-full mt-2 py-6 text-md">
                {isSubmitting ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Simpan Paket')}
            </Button>
        </form>
    )
}
