import ArticleForm from "@/components/app/form/article-form"
import { getArticleById } from "@/lib/actions/article.action"
import { notFound } from "next/navigation"

export default async function AdminEditArticlePage(
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params
    const articleId = Number(id)

    if (isNaN(articleId) || articleId <= 0) notFound()

    const result = await getArticleById(articleId)
    if (!result.success || !result.data) notFound()

    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Edit Artikel</h1>
            <ArticleForm article={result.data} />
        </div>
    )
}
