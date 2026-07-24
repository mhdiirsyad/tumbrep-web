import ArticleCard from "@/components/app/article-card"
import { getPublicArticles } from "@/lib/actions/article.action"

export const metadata = {
    title: "Tumbrep | Berita",
    description: "Berita dan informasi terkini seputar desa",
}

export default async function PublicArticlePage() {
    const { data: articles } = await getPublicArticles()

    return (
        <div className="container mx-auto py-6 px-4">
            <div className="text-center mb-6">
                <h1 className="font-bold text-2xl text-primary">Berita Desa</h1>
                <h2 className="text-lg text-on-secondary-fixed font-medium">Ikuti kabar dan kegiatan terbaru dari desa kami.</h2>
            </div>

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
        </div>
    )
}
