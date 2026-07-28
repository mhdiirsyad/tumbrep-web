import ArticleForm from "@/components/app/form/article-form"

export default function AdminAddArticlePage() {
    return (
        <div className="max-w-3xl mx-auto py-4 px-4 w-full">
            <h1 className="text-2xl font-bold text-primary mb-6">Tambah Artikel</h1>
            <ArticleForm />
        </div>
    )
}
