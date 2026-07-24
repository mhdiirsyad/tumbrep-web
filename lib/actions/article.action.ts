'use server'

import { desc, eq } from "drizzle-orm"
import { revalidatePath } from "next/cache"
import { db } from "../db"
import { article } from "../db/schema"
import { checkAdmin } from "../auth/check-admin"
import { uploadFile, deleteFile } from "../cloudinary"
import { slugify } from "../utils/slugify"

const FILE_SIZE = 1 * 1024 * 1024

function revalidateArticlePaths() {
    revalidatePath('/')
    revalidatePath('/article')
    revalidatePath('/admin/article')
}

// ================= PUBLIC (read only) =================

export async function getPublicArticles(limit?: number) {
    try {
        const articles = await db.select()
            .from(article)
            .orderBy(desc(article.createdAt))
            .limit(limit ?? 100)

        return { success: true, data: articles }
    } catch (e) {
        const err = e as Error
        return { success: false, data: [], error: err.message }
    }
}

export async function getArticleBySlug(slug: string) {
    try {
        const [selected] = await db.select()
            .from(article)
            .where(eq(article.slug, slug))
            .limit(1)

        if (!selected) return { success: false, data: null }
        return { success: true, data: selected }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

export async function getArticleById(id: number) {
    try {
        const [selected] = await db.select()
            .from(article)
            .where(eq(article.id, id))
            .limit(1)

        if (!selected) return { success: false, data: null }
        return { success: true, data: selected }
    } catch (e) {
        const err = e as Error
        return { success: false, data: null, error: err.message }
    }
}

// ================= ADMIN (CRUD) =================

export async function addArticle(formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const title = formData.get('title') as string
        const author = formData.get('author') as string
        const content = formData.get('content') as string
        const thumbnailFile = formData.get('thumbnail') as File

        if (!title || !author || !content) {
            throw new Error('Data artikel tidak lengkap')
        }

        if (thumbnailFile && thumbnailFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Thumbnail opsional
        let thumbnailUrl: string | undefined
        if (thumbnailFile && thumbnailFile.size > 0) {
            const uploadResult = await uploadFile(thumbnailFile, 'articles')
            thumbnailUrl = uploadResult.secure_url
        }

        // Slug unik: tambah suffix timestamp jika sudah dipakai
        let slug = slugify(title)
        const [existing] = await db.select({ id: article.id })
            .from(article)
            .where(eq(article.slug, slug))
        if (existing) slug = `${slug}-${Date.now()}`

        await db.insert(article).values({
            title,
            slug,
            author,
            content,
            thumbnailUrl
        })

        revalidateArticlePaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menambahkan artikel' }
    }
}

export async function updateArticle(articleId: number, formData: FormData) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const title = formData.get('title') as string
        const author = formData.get('author') as string
        const content = formData.get('content') as string
        const thumbnailFile = formData.get('thumbnail') as File

        if (!title || !author || !content) {
            throw new Error('Data artikel tidak lengkap')
        }

        if (thumbnailFile && thumbnailFile.size > FILE_SIZE) {
            throw new Error('Gambar terlalu besar, maksimal 1MB')
        }

        // Thumbnail baru opsional saat edit: kosong = pertahankan yang lama
        const hasNewThumbnail = thumbnailFile && thumbnailFile.size > 0
        let thumbnailUrl: string | undefined
        let oldThumbnailUrl: string | null = null

        if (hasNewThumbnail) {
            const [old] = await db.select({ thumbnailUrl: article.thumbnailUrl })
                .from(article)
                .where(eq(article.id, articleId))
            oldThumbnailUrl = old?.thumbnailUrl ?? null

            const uploadResult = await uploadFile(thumbnailFile, 'articles')
            thumbnailUrl = uploadResult.secure_url
        }

        const [updated] = await db.update(article).set({
            title,
            author,
            content,
            ...(thumbnailUrl ? { thumbnailUrl } : {})
        }).where(eq(article.id, articleId))
        .returning({ id: article.id })

        if (!updated) throw new Error('Artikel tidak ditemukan')

        // Hapus thumbnail lama agar tidak orphan
        if (hasNewThumbnail && oldThumbnailUrl) {
            await deleteFile(oldThumbnailUrl).catch(() => {})
        }

        revalidateArticlePaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal mengubah artikel' }
    }
}

export async function deleteArticle(articleId: number) {
    try {
        const { isAdmin } = await checkAdmin()
        if (!isAdmin) throw new Error('Tidak memiliki akses')

        const [deleted] = await db.delete(article)
            .where(eq(article.id, articleId))
            .returning({ thumbnailUrl: article.thumbnailUrl })

        if (!deleted) throw new Error('Artikel tidak ditemukan')

        if (deleted.thumbnailUrl) {
            await deleteFile(deleted.thumbnailUrl).catch(() => {})
        }

        revalidateArticlePaths()
        return { success: true }
    } catch (e) {
        const err = e as Error
        return { success: false, error: err.message || 'Gagal menghapus artikel' }
    }
}
