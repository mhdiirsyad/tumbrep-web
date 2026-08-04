'use server'

import { eq, ilike } from "drizzle-orm"
import { db } from "../db"
import { potensi } from "../db/schema"
import { checkAdmin } from "../auth/check-admin"
import { FILE_SIZE } from "../constants/file-size"
import { deleteFile, uploadFile } from "../cloudinary"
import { slugify } from "../utils/slugify"
import { revalidatePath } from "next/cache"

export async function getAllPotensi(name: string) {
    const trimmedName = name.trim()
    console.log(trimmedName)
    try {
        const result = await db.query.potensi.findMany({
            where: (potensi, {ilike}) => (ilike(potensi.title, `%${trimmedName}%`))
        })
        if (!result) return {success: false, error: "Tidak ditemuan potensi"}
        return {success: true, potensi: result}
    } catch (e) {
        const err = e as Error
        return {
            success: false,
            error: err.message || "Data tidak ditemukan"
        }
    }
}

export async function getPotensiBySlug(slug: string) {
    try {
        const result = await db.query.potensi.findFirst({
            where: eq(potensi.slug, slug)
        })

        if(!result) return {success: false, error: "Tidak ditemukan"}
        return {success: true, data: result}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message || "Tidak Ditemukan"}
    }
}

export async function addPotensi(formData: FormData) {
    try {
        const {isAdmin} = await checkAdmin()
        if(!isAdmin) throw new Error("Tidak Memiliki Akses")

        const title = formData.get("title") as string
        const description = formData.get("description") as string
        const imageFile = formData.get("image") as File

        if(!title || !description || imageFile.size === 0) {
            throw new Error('Data Produk tidak lengkap')
        }

        if(imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        const uploadResult = await uploadFile(imageFile, 'potensi')
        const imageUrl = uploadResult.secure_url
        
        let slug = slugify(title)
        const existing = await getPotensiBySlug(slug)
        if(existing.data) {
            slug = `${slug}-${Date.now()}`
        }

        const newPotensi = await db.insert(potensi).values({
            title: title,
            description: description,
            img_url: imageUrl,
            slug: slug
        }).returning({newSlug: potensi.slug})

        if(!newPotensi) {
            throw new Error("Gagal Menambahkan Potensi Baru")
        }

        revalidatePath("/potensi")
        return {success: true}
    } catch (e) {
        const err = e as Error
        console.log(err.message)
        return {success: false, error: err.message}
    }
}

export async function getIdPotensiFromSlug(slug: string) {
    try {
        const result = await db.query.potensi.findFirst({
            where: eq(potensi.slug, slug),
            columns: {
                id: true
            }
        })

        if (!result) {
            throw new Error("Potensi tidak ditemukan")
        }

        return {
            success: true,
            data: result.id
        }
    } catch (e) {
        const err = e as Error
        return {
            succes: true, error: err.message
        }
    }
}

export async function updatePotensi(slug: string, formData: FormData) {
    try {
        const {isAdmin} = await checkAdmin()
        if(!isAdmin) throw new Error("Tidak Memiliki Akses")

        const title = formData.get("title") as string
        const description = formData.get("description") as string
        const imageFile = formData.get("image") as File

        if(!title || !description || imageFile.size === 0) {
            throw new Error('Data Potensi tidak lengkap')
        }

        if(imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Gambar baru opsional saat edit: kosong = pertahankan yang lama
        const hasNewImage = imageFile && imageFile.size > 0
        let imageUrl: string | undefined
        let oldImageUrl: string | null = null

        if (hasNewImage) {
            const old = await db.query.potensi.findFirst({
                columns: {
                    img_url: true
                },
                where: eq(potensi.slug, slug)
            })
            oldImageUrl = old?.img_url ?? null

            const uploadResult = await uploadFile(imageFile, 'potensi')
            imageUrl = uploadResult.secure_url
        }

        const [updated] = await db.update(potensi).set({
            title,
            description,
            ...(imageUrl ? { imageUrl } : {})
        }).where(eq(potensi.slug, slug))
        .returning({ slug: potensi.slug })

        if(!updated) {
            throw new Error("Gagal Menungpdate Potensi")
        }

        if (hasNewImage && oldImageUrl) {
            await deleteFile(oldImageUrl).catch(() => {})
        }
        revalidatePath("/potensi")
        return {success: true}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message}
    }
}

export async function deletePotensi(id: number) {
    try {
        const {isAdmin} = await checkAdmin()
        if(!isAdmin) throw new Error("Tidak Memiliki Akses")

        const [deleted] = await db.delete(potensi).where(eq(potensi.id, id)).returning({imgUrl: potensi.img_url})

        if(!deleted) {
            throw new Error("Gagal Menghapus Potensi")
        }

        if(deleted.imgUrl) {
            await deleteFile(deleted.imgUrl)
        }
        revalidatePath("/admin/potensi")
        return {success: true}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message}
    }
}