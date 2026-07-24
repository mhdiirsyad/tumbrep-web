'use server'

import { and, count, eq, ilike } from "drizzle-orm";
import { db } from "../db";
import { product, store } from "../db/schema";
import { revalidatePath } from "next/cache";

export async function getAllMerchants(name: string="", status: boolean | undefined = undefined) {
    const trimedName = name.trim()
    try {
        const filters = []
        if(trimedName !== "") {
            filters.push(ilike(store.name, `%${trimedName}%`))
        }

        if(status !== undefined) {
            filters.push(eq(store.is_verified, status))
        }
        const merchants = await db.select({
            stores: store,
            productCount: count(product.id)
        }).from(store)
        .innerJoin(product, (eq(store.id, product.storeId)))
        .where(and(...filters))
        .groupBy(store.id)
        console.log(merchants)

        return {success: true, data: merchants}
    } catch (e) {
        const err = e as Error
        console.log(err.message)
        return {success: false, error: err.message}
    }
}

export async function getMerchantById(storeId: number) {
    try {
        const merchant = await db.query.store.findFirst({
            with: {
                products: {
                    orderBy: (t, {desc}) => desc(t.createdAt)
                }
            },
            where: (store, {eq}) => eq(store.id, storeId)
        })
        if(!merchant) return {success: true, data: null}
        return {success: true, data: merchant}
    } catch (e) {
        const err = e as Error
        return {success: false, error: err.message}
    }
}

export async function verifyMerchant(storeId: number) {
    try {
        const [verified] = await db.update(store).set({
            is_verified: true
        }).where(eq(store.id, storeId))
        .returning({
            store: store.id,
            verified: store.is_verified
        })

        if(!verified) {
            return {success: false, data: null}
        }
        console.log(storeId, verified)

        revalidatePath(`/admin/merchant/${storeId}`)
        return {success: true, data: verified}
    } catch(e) {
        const err = e as Error
        console.log(err.message)
        return {success: false, error: err.message}
    }
}