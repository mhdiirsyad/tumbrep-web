'use server'

import { asc, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "../db"
import { destination, mapMarker, tourDestination } from "../db/schema"
import { checkAdmin } from "../auth/check-admin"
import { uploadFile, deleteFile } from "../cloudinary"
import { slugify } from "../utils/slugify"

const FILE_SIZE = 1 * 1024 * 1024

function revalidateDestinationPaths() {
    revalidatePath('/map')
    revalidatePath('/tour')
    revalidatePath('/admin/destination')
}

// ================= PUBLIC (read only) =================

/** Semua destinasi + titik lokasinya (untuk admin list & form tour) */
export async function getDestinationsWithLocation() {
    try {
        const dests = await db.query.destination.findMany({
            with: {
                location: true
            },
            orderBy: asc(destination.name)
        })

        return { success: true, data: dests }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

export async function getDestinationById(id: number) {
    try {
        const selected = await db.query.destination.findFirst({
            where: eq(destination.id, id),
            with: {
                location: true
            }
        })

        if (!selected) return { success: false, data: null }
        return { success: true, data: selected }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

// ================= ADMIN (CRUD) =================

function parseDestinationForm(formData: FormData) {
    const name = formData.get('name') as string
    const description = formData.get('description') as string
    const lat = Number(formData.get('latitude'))
    const lng = Number(formData.get('longitude'))
    const imageFile = formData.get('image') as File

    return { name, description, lat, lng, imageFile }
}

export async function addDestination(formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const { name, description, lat, lng, imageFile } = parseDestinationForm(formData)

        if (!name || !description || !lat || !lng) {
            throw new Error('Data destinasi tidak lengkap (nama, deskripsi, dan titik lokasi wajib)')
        }

        if (imageFile && imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Gambar opsional
        let imageUrl: string | undefined
        if (imageFile && imageFile.size > 0) {
            const uploadResult = await uploadFile(imageFile, 'destinations')
            imageUrl = uploadResult.secure_url
        }

        // Slug unik dari nama: tambah suffix timestamp jika sudah dipakai
        let slug = slugify(name)
        const [existingSlug] = await db.select({ id: destination.id })
            .from(destination)
            .where(eq(destination.slug, slug))
        if (existingSlug) slug = `${slug}-${Date.now()}`

        const [added] = await db.insert(destination).values({
            name,
            slug,
            description,
            imageUrl
        }).returning({ id: destination.id })

        if (!added) throw new Error('Gagal menambahkan destinasi')

        // Titik lokasi di peta
        await db.insert(mapMarker).values({
            destinationId: added.id,
            category: 'wisata',
            title: name,
            lat,
            long: lng
        })

        revalidateDestinationPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menambahkan destinasi' }
    }
}

export async function updateDestination(destinationId: number, formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const { name, description, lat, lng, imageFile } = parseDestinationForm(formData)

        if (!name || !description || !lat || !lng) {
            throw new Error('Data destinasi tidak lengkap (nama, deskripsi, dan titik lokasi wajib)')
        }

        if (imageFile && imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Gambar baru opsional saat edit: kosong = pertahankan yang lama
        const hasNewImage = imageFile && imageFile.size > 0
        let imageUrl: string | undefined
        let oldImageUrl: string | null = null

        if (hasNewImage) {
            const [old] = await db.select({ imageUrl: destination.imageUrl })
                .from(destination)
                .where(eq(destination.id, destinationId))
            oldImageUrl = old?.imageUrl ?? null

            const uploadResult = await uploadFile(imageFile, 'destinations')
            imageUrl = uploadResult.secure_url
        }

        const [updated] = await db.update(destination).set({
            name,
            description,
            ...(imageUrl ? { imageUrl } : {})
        }).where(eq(destination.id, destinationId))
        .returning({ id: destination.id })

        if (!updated) throw new Error('Destinasi tidak ditemukan')

        // Update titik lokasi; insert jika belum punya marker
        const [existingMarker] = await db.select({ id: mapMarker.id })
            .from(mapMarker)
            .where(eq(mapMarker.destinationId, destinationId))

        if (existingMarker) {
            await db.update(mapMarker).set({
                title: name,
                lat,
                long: lng
            }).where(eq(mapMarker.id, existingMarker.id))
        } else {
            await db.insert(mapMarker).values({
                destinationId,
                category: 'wisata',
                title: name,
                lat,
                long: lng
            })
        }

        if (hasNewImage && oldImageUrl) {
            await deleteFile(oldImageUrl).catch(() => {})
        }

        revalidateDestinationPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal mengubah destinasi' }
    }
}

export async function deleteDestination(destinationId: number) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        // Lepas relasi paket wisata dulu (FK tour_dest -> destination tanpa cascade)
        await db.delete(tourDestination).where(eq(tourDestination.destId, destinationId))

        // map_marker ikut terhapus otomatis (FK onDelete: cascade)
        const [deleted] = await db.delete(destination)
            .where(eq(destination.id, destinationId))
            .returning({ imageUrl: destination.imageUrl })

        if (!deleted) throw new Error('Destinasi tidak ditemukan')

        if (deleted.imageUrl) {
            await deleteFile(deleted.imageUrl).catch(() => {})
        }

        revalidateDestinationPaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menghapus destinasi' }
    }
}
