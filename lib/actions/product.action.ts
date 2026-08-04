'use server'
import { db } from "@/lib/db"
import { checkUserStore } from "./store.action"
import { product, store } from "@/lib/db/schema"
import { and, desc, DrizzleError, eq, ilike, like } from "drizzle-orm"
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
        const { isAuth, store } = await checkUserStore()
        if (!isAuth || !store) {
            throw new Error('Tidak memiliki akses')
        }
        if (!store.is_verified) {
            throw new Error('Toko Anda belum diverifikasi. Silakan hubungi admin untuk verifikasi.')
        }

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
        // Otorisasi: hanya pemilik toko yang boleh menghapus produknya
        const { isAuth, store } = await checkUserStore()
        if (!isAuth || !store) {
            throw new Error('Tidak memiliki akses')
        }
        if (!store.is_verified) {
            throw new Error('Toko Anda belum diverifikasi. Silakan hubungi admin untuk verifikasi.')
        }

        const [deleted] = await db.delete(product)
            .where(and(
                eq(product.id, productId),
                eq(product.storeId, store.id)
            ))
            .returning({ imageUrl: product.imageUrl })

        if (!deleted) {
            throw new Error('Produk tidak ditemukan')
        }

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
        const {isAuth, store} = await checkUserStore();
        if(!isAuth || !store) throw new Error('Tidak memiliki akses')
        if (!store.is_verified) {
            throw new Error('Toko Anda belum diverifikasi. Silakan hubungi admin untuk verifikasi.')
        }
            
        const name = formData.get('name') as string
        const description = formData.get('description') as string
        const price = Number(formData.get('price'))
        const imageFile = formData.get('image') as File

        if(!name || !description || !price) {
            throw new Error('Data Produk tidak lengkap')
        }

        if(imageFile && imageFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Gambar baru opsional saat edit: kosong = pertahankan gambar lama
        const hasNewImage = imageFile && imageFile.size > 0
        let imageUrl: string | undefined
        let oldImageUrl: string | undefined

        if (hasNewImage) {
            const [old] = await db.select({ imageUrl: product.imageUrl })
                .from(product)
                .where(eq(product.id, productId))
            oldImageUrl = old?.imageUrl

            const uploadResult = await uploadFile(imageFile, 'products')
            imageUrl = uploadResult.secure_url
        }

        await db.update(product).set({
            name,
            price,
            description,
            ...(imageUrl ? { imageUrl } : {})
        }).where(eq(product.id, productId))

        // Hapus gambar lama agar tidak jadi orphan
        if (hasNewImage && oldImageUrl) {
            await deleteFile(oldImageUrl).catch(() => {})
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
    if (!isAuth || !store) return {success: false, data: null}

    const [storeProduct] = await db.select()
        .from(product)
        .where(and(
            eq(product.storeId, store.id), 
            eq(product.id, productId)
        )).orderBy(desc(product.createdAt))

    return {success: true, data: storeProduct, storeId: store.id}
}

export async function getPublicProducts() {
    try {
        const products = await db.select({
            product,
            store
        }).from(product)
        .innerJoin(store, eq(product.storeId, store.id))

        return {success: true, products}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message || 'Katalog masih kosong'}
    }
}

export async function getPublicProduct(productId: number) {
    try {
        const [selectedProduct] = await db.select({
            product: product,
            store: store
        }).from(product)
        .innerJoin(store, eq(product.storeId, store.id))
        .where(eq(product.id, productId))
        .limit(1)

        if(!selectedProduct) return null
        return {success: true, product: selectedProduct}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message || 'Produk tidak ditemukan'}
    }
}

export async function getPublicProductbyName(name: string) {
    try {
        const products = await db.select({
            product,
            store
        }).from(product)
        .innerJoin(store, eq(store.id, product.storeId))
        .where(ilike(product.name, `%${name}%`)).orderBy(desc(product.createdAt))

        if(products.length === 0) return null
        return {success: true, products: products}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message || `${name} tidak ditemukan`}
    }
}