import ArticleCard from "@/components/app/article-card"
import { Button } from "@/components/ui/button"
import { getPublicArticles } from "@/lib/actions/article.action"
import { Plus } from "lucide-react"
import Link from "next/link"

export default async function AdminArticlePage() {
    const { data: articles } = await getPublicArticles()

    return (
        <div className="max-w-5xl mx-auto py-4 px-4 w-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-primary">Kelola Berita</h1>
                <Link href="/admin/article/add">
                    <Button>
                        <Plus className="w-4 h-4 mr-1" /> Tambah Artikel
                    </Button>
                </Link>
            </div>

            {!articles || articles.length === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">Belum ada artikel. Tambahkan artikel pertama Anda.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map((article) => (
                        <ArticleCard key={article.id} article={article} isAdmin />
                    ))}
                </div>
            )}
        </div>
    )
}
