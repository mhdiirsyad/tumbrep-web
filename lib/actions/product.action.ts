'use server'

import { db } from "@/db"
import { checkUserStore } from "./store.action"
import { product } from "@/db/schema"
import { and, desc, DrizzleError, eq } from "drizzle-orm"
import { uploadFile, deleteFile } from "../cloudinary"
import { revalidatePath } from "next/cache"

const FILE_SIZE = 1 * 1024 * 1024
export async function getMerchantProducts() {
    const { isAuth, store } = await checkUserStore()

    if (!isAuth || !store) return {success: false, data: []}

    const storeProducts = await db.select()
        .from(product)
        .where(eq(product.storeId, store.id))
        .orderBy(desc(product.createdAt))

    return {success: true, data: storeProducts, storeId: store.id}
}

export async function addProduct(formData: FormData, storeId: number) {
    try {
        const name = formData.get('name') as string
        const description = formData.get('description') as string
        const price = Number(formData.get('price'))
        const imageFile = formData.get('image') as File
        console.log(imageFile)

        if(!name || !description || !price || imageFile.size === 0) {
            throw new Error('Data Produk tidak lengkap')
        }

        if(imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        const uploadResult = await uploadFile(imageFile, 'products')
        const imageUrl = uploadResult.secure_url

        await db.insert(product).values({
            name,
            description,
            storeId,
            price,
            imageUrl
        })

        revalidatePath('/merchant/catalog')
        return {success: true}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
        return {success: false, error: e.message || 'Gagal menambahkan produk'}
    }
}

export async function deleteProduct(productId: number) {
    try {
        const [deleted] = await db.delete(product)
            .where(eq(product.id, productId))
            .returning({ imageUrl: product.imageUrl })

        // Hapus gambar di Cloudinary agar tidak jadi orphan
        if (deleted?.imageUrl) {
            await deleteFile(deleted.imageUrl).catch(() => {})
        }

        revalidatePath('/merchant/catalog')
        return {success: true}
    } catch (e) {
        const err = e as DrizzleError
        return {success: false, error: err.message || 'Gagal menghapus produk'}
    }
}

export async function updateProduct(productId: number, formData: FormData) {
    try {
        const name = formData.get('name') as string
        const description = formData.get('description') as string
        const price = Number(formData.get('price'))
        const imageFile = formData.get('image') as File

        if(!name || !description || !price || imageFile.size === 0) {
            throw new Error('Data Produk tidak lengkap')
        }

        if(imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        const uploadResult = await uploadFile(imageFile, 'products')
        const imageUrl = uploadResult.secure_url

        const [old] = await db.select({ imageUrl: product.imageUrl })
            .from(product)
            .where(eq(product.id, productId))

        await db.update(product).set({
            name,
            price,
            description,
            imageUrl
        }).where(eq(product.id, productId))

        // Hapus gambar lama agar tidak jadi orphan
        if (old?.imageUrl) {
            await deleteFile(old.imageUrl).catch(() => {})
        }

        revalidatePath('/merchant/catalog')
        return {success: true} 
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message || 'Gagal mengubah informasi produk'}
    }
}

export async function getMerchantProduct(productId: number) {
    const {isAuth, store} = await checkUserStore()
    if (!isAuth || !store) return {success: false, data: []}

    const storeProduct = await db.select()
        .from(product)
        .where(and(
            eq(product.storeId, store.id), 
            eq(product.id, productId)
        )).orderBy(desc(product.createdAt))

    return {success: true, data: storeProduct, storeId: store.id}
}