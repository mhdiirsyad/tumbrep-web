'use client'

import { addStatistic, updateStatistic } from "@/lib/actions/statistic.action"
import { Statistic } from "@/lib/db/schema/statistic"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/** Preset kategori umum — tetap bisa isi kategori baru secara bebas */
const CATEGORY_PRESETS = ['penduduk', 'wilayah', 'fasilitas', 'ekonomi', 'pendidikan']

type StatisticFormProps = {
    statistic?: Statistic // ada = mode edit
}

export default function StatisticForm({ statistic }: StatisticFormProps) {
    const router = useRouter()
    const isEdit = !!statistic
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [category, setCategory] = useState(statistic?.category ?? '')

    async function handleSubmit(formData: FormData) {
        setIsSubmitting(true)

        const result = isEdit
            ? await updateStatistic(statistic.id, formData)
            : await addStatistic(formData)

        if (result.error) {
            toast.error(result.error, { position: 'top-right' })
        } else {
            toast.success(isEdit ? 'Statistik berhasil diperbarui' : 'Statistik berhasil ditambahkan', { position: 'top-right' })
            router.push('/admin/statistic')
            router.refresh()
        }
        setIsSubmitting(false)
    }

    return (
        <form action={handleSubmit} className="bg-white p-5 md:p-6 rounded-xl border shadow-sm flex flex-col gap-6">
            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Kategori <span className="text-red-500">*</span></label>
                <Input
                    name="category"
                    required
                    placeholder="Cth: penduduk"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />
                {/* Chip preset untuk konsistensi penamaan kategori */}
                <div className="flex flex-wrap gap-2 mt-1">
                    {CATEGORY_PRESETS.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => setCategory(preset)}
                            className={`px-3 py-1 rounded-full border text-xs transition-colors ${
                                category === preset
                                    ? 'bg-primary text-on-primary border-primary'
                                    : 'bg-surface text-on-surface-variant border-outline-variant hover:border-primary'
                            }`}
                        >
                            {preset}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Label <span className="text-red-500">*</span></label>
                <Input name="label" required placeholder="Cth: Penduduk" defaultValue={statistic?.label} />
                <p className="text-xs text-muted-foreground">Nama yang tampil di halaman utama, cth: Penduduk, Luas Wilayah (Ha), Dusun Aktif.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium">Nilai <span className="text-red-500">*</span></label>
                    <Input name="value" type="number" required min={0} placeholder="4520" inputMode="numeric" defaultValue={statistic?.value} />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium">Tahun <span className="text-red-500">*</span></label>
                    <Input name="year" type="number" required min={1900} max={2200} placeholder={String(new Date().getFullYear())} inputMode="numeric" defaultValue={statistic?.year ?? new Date().getFullYear()} />
                </div>
            </div>

            <Button type="submit" disabled={isSubmitting} className="w-full mt-2 py-6 text-md">
                {isSubmitting ? 'Menyimpan...' : (isEdit ? 'Simpan Perubahan' : 'Simpan Statistik')}
            </Button>
        </form>
    )
}
