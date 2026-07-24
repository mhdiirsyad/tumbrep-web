import Image from "next/image"
import Link from "next/link"
import { Calendar, Newspaper, UserRound } from "lucide-react"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Article } from "@/lib/db/schema/article"
import DeleteDialogButton from "@/components/app/delete-dialog-button"

interface ArticleCardProps {
    article: Article
    /** true = tampilkan aksi edit/hapus (halaman admin) */
    isAdmin?: boolean
}

export function formatArticleDate(date: Date | null) {
    if (!date) return '-'
    return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }).format(date)
}

/**
 * Kartu artikel reusable: publik (link ke detail) & admin (aksi edit/hapus).
 */
export default function ArticleCard({ article, isAdmin = false }: ArticleCardProps) {
    const card = (
        <Card className="w-full gap-4 overflow-hidden pt-0 h-full">
            <div className="relative aspect-video w-full bg-surface-container">
                {article.thumbnailUrl ? (
                    <Image
                        src={article.thumbnailUrl}
                        alt={article.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <Newspaper className="w-10 h-10 text-outline" />
                    </div>
                )}
            </div>
            <CardHeader>
                <div className="flex items-center gap-3 text-sm text-outline">
                    <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-secondary" />
                        {formatArticleDate(article.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                        <UserRound className="w-4 h-4 text-secondary" />
                        {article.author}
                    </span>
                </div>
                <CardTitle className="line-clamp-2 text-lg font-bold leading-tight">
                    {article.title}
                </CardTitle>
                <CardDescription className="line-clamp-2">
                    {article.content}
                </CardDescription>
            </CardHeader>

            {isAdmin && (
                <CardFooter>
                    <div className="w-full flex gap-2 justify-end">
                        <Link href={`/admin/article/${article.id}/edit`}>
                            <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <DeleteDialogButton id={article.id} name={article.title} type="article" />
                    </div>
                </CardFooter>
            )}
        </Card>
    )

    if (!isAdmin) {
        return <Link href={`/article/${article.slug}`} className="block h-full">{card}</Link>
    }
    return card
}
