import ArticleCard from "@/components/app/article-card"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { getPublicArticles } from "@/lib/actions/article.action"
import { Calendar, UserRound } from "lucide-react"
import Image from "next/image"
import { Suspense } from "react"

export const metadata = {
    title: "Tumbrep | Berita",
    description: "Berita dan informasi terkini seputar desa",
}

const PublicArticlePageSkeleton = () => {
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, index) => (
                <Card key={index} className="w-full gap-4 overflow-hidden pt-0 h-full">
                    <div className="relative aspect-video w-full bg-surface-container">
                        <Skeleton className="w-full h-full" />
                    </div>
                    <CardHeader>
                        <div className="flex items-center gap-3 text-sm text-outline">
                            <span className="flex items-center gap-1">
                                <Calendar className="w-4 h-4 text-secondary" />
                                <Skeleton className="w-full h-full" />
                            </span>
                            <span className="flex items-center gap-1">
                                <UserRound className="w-4 h-4 text-secondary" />
                                <Skeleton className="w-full h-full" />
                            </span>
                        </div>
                        <CardTitle className="line-clamp-2 text-lg font-bold leading-tight">
                            <Skeleton className="w-full h-full" />
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                            <Skeleton className="w-full h-full" />
                        </CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </div>
    )
}

export default async function PublicArticlePage() {
    const { data: articles } = await getPublicArticles()

    return (
        <div className="container mx-auto py-6 px-4">
            <div className="text-center mb-6">
                <h1 className="font-bold text-2xl text-primary">Berita Desa</h1>
                <h2 className="text-lg text-on-secondary-fixed font-medium">Ikuti kabar dan kegiatan terbaru dari desa kami.</h2>
            </div>
            <Suspense fallback={<PublicArticlePageSkeleton />}>
                {!articles || articles.length === 0 ? (
                    <div className="py-12 text-center">
                        <p className="text-gray-500">Belum ada berita</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {articles.map((article) => (
                            <ArticleCard key={article.id} article={article} />
                        ))}
                    </div>
                )}
            </Suspense>
        </div>
    )
}
