'use server'

import { asc, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { db } from "../db";
import { destination, tour, tourDestination } from "../db/schema";
import { checkAdmin } from "../auth/check-admin";
import { slugify } from "../utils/slugify";

function revalidateTourPaths() {
    revalidatePath('/')
    revalidatePath('/tour')
    revalidatePath('/admin/tour')
}

// ================= PUBLIC (read only) =================

export async function getTourPackages() {
    try {
        const tours = await db.query.tour.findMany({
            with: {
                tourDests: {
                    with: {
                        dests: true
                    }
                }
            },
            orderBy: asc(tour.id)
        })

        return { success: true, data: tours }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

export async function getTourPackageById(id: number) {
    try {
        const selectedTour = await db.query.tour.findFirst({
            where: eq(tour.id, id),
            with: {
                tourDests: {
                    with: {
                        dests: {
                            with: {
                                location: true
                            }
                        }
                    }
                }
            },
        })

        if (!selectedTour) return { success: false, data: null }
        return { success: true, data: selectedTour }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

/** Daftar destinasi untuk pilihan di form admin */
export async function getDestinations() {
    try {
        const dests = await db.select()
            .from(destination)
            .orderBy(asc(destination.name))

        return { success: true, data: dests }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

// ================= ADMIN (CRUD) =================

function parseTourForm(formData: FormData) {
    const name = formData.get('name') as string
    const price = Number(formData.get('price'))
    const description= formData.get('description') as string
    // Dukung multi-destinasi: checkbox/select dengan name yang sama
    const destIds = formData.getAll('destination')
        .map(Number)
        .filter((d) => !isNaN(d) && d > 0)

    return { name, price, destIds, description }
}

export async function addTourPackage(formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const { name, price, destIds, description } = parseTourForm(formData)

        if (!name || !price || destIds.length === 0) {
            throw new Error('Data paket wisata tidak lengkap')
        }

        let slug = slugify(name)
        const existing = await db.query.tour.findFirst({
            where: eq(tour.slug, slug)
        })
        if(existing) slug = `${slug}-${Date.now()}`
        const [addedTour] = await db.insert(tour).values({
            name,
            price,
            description,
            slug
        }).returning({ tourId: tour.id })

        if (!addedTour) throw new Error('Gagal menambahkan paket wisata')

        await db.insert(tourDestination).values(
            destIds.map((d) => ({
                tourId: addedTour.tourId,
                destId: d
            }))
        )

        revalidateTourPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menambahkan paket wisata' }
    }
}

export async function editTourPackage(tourId: number, formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const { name, price, destIds, description } = parseTourForm(formData)

        if (!name || !price || destIds.length === 0) {
            throw new Error('Data paket wisata tidak lengkap')
        }

        const [updatedTour] = await db.update(tour).set({
            name,
            price,
            description
        }).where(eq(tour.id, tourId))
        .returning({ tourId: tour.id })

        if (!updatedTour) throw new Error('Paket wisata tidak ditemukan')

        // Ganti semua relasi destinasi: hapus lama, insert baru
        await db.delete(tourDestination).where(eq(tourDestination.tourId, tourId))
        await db.insert(tourDestination).values(
            destIds.map((d) => ({
                tourId,
                destId: d
            }))
        )

        revalidateTourPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal mengedit paket wisata' }
    }
}

export async function deleteTourPackage(tourId: number) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        // Hapus relasi dulu (FK tour_dest -> tour tanpa cascade)
        await db.delete(tourDestination).where(eq(tourDestination.tourId, tourId))

        const [deletedTour] = await db.delete(tour)
            .where(eq(tour.id, tourId))
            .returning({ tourId: tour.id })

        if (!deletedTour) throw new Error('Paket wisata tidak ditemukan')

        revalidateTourPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menghapus paket wisata' }
    }
}
