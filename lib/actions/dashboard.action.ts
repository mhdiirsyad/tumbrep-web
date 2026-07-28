'use server'

import { count, desc, eq, max } from "drizzle-orm"
import { db } from "../db"
import { article, destination, mapMarker, statistic, store, tour } from "../db/schema"
import { checkAdmin } from "../auth/check-admin"

/**
 * Fast query: hanya counts (ringkasan) tanpa list data
 * Dirender langsung di summary cards
 */
export async function getAdminDashboardCounts() {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const [
            [articleCount],
            [destinationCount],
            [destinationWithLocationCount],
            [merchantCount],
            [unverifiedMerchantCount],
            [statisticCount],
            [latestStatisticYear],
            [tourCount],
        ] = await Promise.all([
            db.select({ value: count() }).from(article),
            db.select({ value: count() }).from(destination),
            db.select({ value: count() }).from(mapMarker).where(eq(mapMarker.category, 'wisata')),
            db.select({ value: count() }).from(store),
            db.select({ value: count() }).from(store).where(eq(store.is_verified, false)),
            db.select({ value: count() }).from(statistic),
            db.select({ value: max(statistic.year) }).from(statistic),
            db.select({ value: count() }).from(tour),
        ])

        return {
            success: true,
            data: {
                article: {
                    total: articleCount.value,
                },
                destination: {
                    total: destinationCount.value,
                    withLocation: destinationWithLocationCount.value,
                },
                merchant: {
                    total: merchantCount.value,
                    unverified: unverifiedMerchantCount.value,
                },
                statistic: {
                    total: statisticCount.value,
                    latestYear: latestStatisticYear.value,
                },
                tour: {
                    total: tourCount.value,
                },
            }
        }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

/**
 * Slow query: detail data (articles terbaru, merchants menunggu verifikasi)
 * Dirender dengan Suspense fallback (skeleton)
 */
export async function getAdminDashboardDetails() {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const [
            latestArticles,
            unverifiedMerchants,
        ] = await Promise.all([
            db.select({ id: article.id, title: article.title, createdAt: article.createdAt })
                .from(article).orderBy(desc(article.createdAt)).limit(3),
            db.select({ id: store.id, name: store.name })
                .from(store).where(eq(store.is_verified, false)).limit(3),
        ])

        return {
            success: true,
            data: {
                article: {
                    latest: latestArticles,
                },
                merchant: {
                    pending: unverifiedMerchants,
                },
            }
        }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}
