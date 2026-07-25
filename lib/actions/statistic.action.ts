'use server'

import { and, desc, eq, max } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "../db"
import { statistic } from "../db/schema"
import { checkAdmin } from "../auth/check-admin"

function revalidateStatisticPaths() {
    revalidatePath('/')
    revalidatePath('/admin/statistic')
}

// ================= PUBLIC (read only) =================

/** Statistik tahun terbaru — untuk section Statistik Desa di halaman utama */
export async function getLatestStatistics() {
    try {
        const [latest] = await db.select({ year: max(statistic.year) }).from(statistic)
        if (!latest?.year) return { success: true, data: [] }

        const stats = await db.select().from(statistic)
            .where(eq(statistic.year, latest.year))
            .orderBy(statistic.category, statistic.label)

        return { success: true, data: stats }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

// ================= ADMIN =================

/** Semua statistik (semua tahun) untuk tabel admin */
export async function getAllStatistics() {
    try {
        const stats = await db.select().from(statistic)
            .orderBy(desc(statistic.year), statistic.category, statistic.label)

        return { success: true, data: stats }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

export async function getStatisticById(id: number) {
    try {
        const [selected] = await db.select().from(statistic).where(eq(statistic.id, id))
        if (!selected) return { success: false, data: null }
        return { success: true, data: selected }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

function parseStatisticForm(formData: FormData) {
    const category = (formData.get('category') as string)?.trim()
    const label = (formData.get('label') as string)?.trim()
    const value = Number(formData.get('value'))
    const year = Number(formData.get('year'))

    return { category, label, value, year }
}

function validateStatistic({ category, label, value, year }: ReturnType<typeof parseStatisticForm>) {
    if (!category || !label || isNaN(value) || !year) {
        throw new Error('Data statistik tidak lengkap')
    }
    if (value < 0) throw new Error('Nilai tidak boleh negatif')
    if (year < 1900 || year > 2200) throw new Error('Tahun tidak valid')
}

export async function addStatistic(formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const parsed = parseStatisticForm(formData)
        validateStatistic(parsed)

        // Cegah duplikat label pada kategori & tahun yang sama
        const [duplicate] = await db.select({ id: statistic.id }).from(statistic)
            .where(and(
                eq(statistic.category, parsed.category),
                eq(statistic.label, parsed.label),
                eq(statistic.year, parsed.year)
            ))
        if (duplicate) throw new Error(`Statistik "${parsed.label}" untuk tahun ${parsed.year} sudah ada`)

        await db.insert(statistic).values(parsed)

        revalidateStatisticPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menambahkan statistik' }
    }
}

export async function updateStatistic(statisticId: number, formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const parsed = parseStatisticForm(formData)
        validateStatistic(parsed)

        const [updated] = await db.update(statistic).set(parsed)
            .where(eq(statistic.id, statisticId))
            .returning({ id: statistic.id })

        if (!updated) throw new Error('Statistik tidak ditemukan')

        revalidateStatisticPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal mengubah statistik' }
    }
}

export async function deleteStatistic(statisticId: number) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const [deleted] = await db.delete(statistic)
            .where(eq(statistic.id, statisticId))
            .returning({ id: statistic.id })

        if (!deleted) throw new Error('Statistik tidak ditemukan')

        revalidateStatisticPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menghapus statistik' }
    }
}
