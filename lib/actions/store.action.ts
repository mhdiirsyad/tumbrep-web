'use server'

import { db } from "@/lib/db";
import { createClient } from "../supabase/server";
import { mapMarker, store, user } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { uploadFile } from "../cloudinary";
import { revalidatePath } from "next/cache";
import { UploadApiErrorResponse } from "cloudinary";
import { FILE_SIZE } from "../constants/file-size";

export async function checkUserStore() {
    const supabase = await createClient()
    const {data : { user }} = await supabase.auth.getUser()

    if(!user) {
        return {
            isAuth: false,
            store: null,
        }
    }

    const userStore = await db.select().from(store).where(eq(store.userId, user.id)).limit(1)

    return {
        isAuth: true,
        user,
        store: userStore.length > 0 ? userStore[0] : null
    }
}

export async function createStore(
    formData: FormData
) {
    try {
        const supabase = await createClient()
        const {data: {user}} = await supabase.auth.getUser()

        if(!user) throw new Error('Silahkan login terlebih dahulu')
        const name = formData.get('name') as string
        const whatsapp = formData.get('whatsapp') as string
        const description = formData.get('description') as string
        const lat = Number(formData.get('latitude'))
        const lng = Number(formData.get('longitude'))
        const logoFile = formData.get('logo') as File

        if(
            !name ||
            !whatsapp ||
            !description ||
            !lat || !lng ||
            logoFile.size === 0
        ) {
            throw new Error('Form tidak lengkap')
        }

        const FILE_SIZE = 1*1024*1024
        if(logoFile.size > FILE_SIZE) {
            throw new Error('Ukuran file lebih dari 1MB')
        }

        const uploadResult = await uploadFile(logoFile, 'logo_umkm')
        const logoUrl = uploadResult.secure_url

        const [newStore] = await db.insert(store).values({
            userId: user.id,
            name,
            whatsapp,
            description,
            profile: logoUrl
        }).returning({id: store.id})

        await db.insert(mapMarker).values({
            storeId: newStore.id,
            category: 'umkm',
            title: name,
            lat,
            long: lng
        })

        revalidatePath('/merchant/dashboard');
        return {'success': true}
    } catch (e) {
        const err = e as UploadApiErrorResponse
        return {
            'success': false,
            'error': err.message,
        }
    }
}

export async function getProfile() {
    const {isAuth, user: authUser, store} =  await checkUserStore();
    
    if(!isAuth || !store) {
        return {success: false, error: 'Toko/akun tidak tersedia'}
    }

    const owner = await db.query.user.findFirst({
        where: eq(user.id, authUser.id)
    })

    return {success: true, owner, store}
}

export async function updateMerchant(formData: FormData) {
    try {
        const {isAuth, store: data, user} = await checkUserStore();
        if(!isAuth || !store || !user) {
            return {success: false, error: "Toko/akun tidak tersedia"}
        }

        const name = formData.get('name') as string
        const whatsapp = formData.get('whatsapp') as string
        const description = formData.get('description') as string
        const lat = Number(formData.get('latitude'))
        const lng = Number(formData.get('longitude'))
        const logoFile = formData.get('logo') as File

        if(
            !name ||
            !whatsapp ||
            !description ||
            !lat || !lng ||
            logoFile.size === 0
        ) {
            throw new Error('Form tidak lengkap')
        }

        if(logoFile && logoFile.size > FILE_SIZE) {
            throw new Error('Ukuran file lebih dari 1MB')
        }

        const hasNewImage = logoFile && logoFile.size > 0
        let profile: string | undefined
        let oldImageUrl: string | undefined

        if(hasNewImage) {
            const old = await db.query.store.findFirst({
                columns: {
                    profile: true
                },
                where: eq(store.userId, user.id)
            })
                oldImageUrl = old?.profile || undefined
                const uploadResult = await uploadFile(logoFile, 'logo_umkm')
                profile = uploadResult.secure_url

        }

        const [updated] = await db.update(store).set({
            name,
            whatsapp,
            description,
            ...(profile ? { profile } : {})
        }).where(eq(store.userId, user.id)).returning({id: store.id})

        await db.update(mapMarker).set({
            storeId: updated.id,
            category: 'umkm',
            title: name,
            lat,
            long: lng
        })

        revalidatePath('/merchant/dashboard');
        return {'success': true}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message}
    }
}