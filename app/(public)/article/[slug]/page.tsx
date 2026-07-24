import { formatArticleDate } from "@/components/app/article-card"
import { getArticleBySlug } from "@/lib/actions/article.action"
import { Calendar, ChevronLeft, UserRound } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

export default async function PublicArticleDetailPage(
    { params }: { params: Promise<{ slug: string }> }
) {
    const { slug } = await params
    const result = await getArticleBySlug(slug)

    if (!result.success || !result.data) notFound()
    const article = result.data

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <Link href="/article" className="inline-flex items-center text-sm text-gray-500 hover:text-primary mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Kembali ke Berita
            </Link>

            <article>
                <h1 className="text-2xl md:text-3xl font-bold text-on-surface leading-tight mb-3">
                    {article.title}
                </h1>

                <div className="flex items-center gap-4 text-sm text-outline mb-6">
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-secondary" />
                        {formatArticleDate(article.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                        <UserRound className="w-4 h-4 text-secondary" />
                        {article.author}
                    </span>
                </div>

                {article.thumbnailUrl && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-6 bg-surface-container">
                        <Image
                            src={article.thumbnailUrl}
                            alt={article.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 768px"
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                <div className="text-on-surface-variant leading-relaxed whitespace-pre-line">
                    {article.content}
                </div>
            </article>
        </div>
    )
}
