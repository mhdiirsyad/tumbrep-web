import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getAdminDashboardDetails } from "@/lib/actions/dashboard.action"
import { formatArticleDate } from "@/components/app/article-card"
import { Newspaper, Store } from "lucide-react"
import Link from "next/link"

export default async function DashboardDetailsSection() {
    const { data: details, error } = await getAdminDashboardDetails()

    if (!details || error) {
        return null
    }

    const { article, merchant } = details

    return (
        <div className="grid md:grid-cols-2 gap-4">
            {/* Artikel terbaru */}
            <Card className="gap-3">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <Newspaper className="w-4 h-4 text-primary" /> Berita Terbaru
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                    {article.latest.length === 0 ? (
                        <p className="text-sm text-on-surface-variant">Belum ada berita.</p>
                    ) : (
                        article.latest.map((a, i) => (
                            <div key={a.id}>
                                {i > 0 && <Separator className="mb-3" />}
                                <Link href={`/admin/article/${a.id}/edit`} className="group flex flex-col">
                                    <span className="text-sm font-medium text-on-surface line-clamp-1 group-hover:text-primary">{a.title}</span>
                                    <span className="text-xs text-on-surface-variant">{formatArticleDate(a.createdAt)}</span>
                                </Link>
                            </div>
                        ))
                    )}
                </CardContent>
            </Card>

            {/* Merchant menunggu verifikasi */}
            <Card className="gap-3">
                <CardHeader>
                    <CardTitle className="text-base flex items-center gap-2">
                        <Store className="w-4 h-4 text-primary" /> Menunggu Verifikasi
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                    {merchant.pending.length === 0 ? (
                        <p className="text-sm text-on-surface-variant">Tidak ada merchant menunggu verifikasi.</p>
                    ) : (
                        <>
                            {merchant.pending.map((m, i) => (
                                <div key={m.id}>
                                    {i > 0 && <Separator className="mb-3" />}
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-medium text-on-surface line-clamp-1">{m.name}</span>
                                        <Link href={`/admin/merchant/${m.id}`}>
                                            <Button variant="outline" size="xs">Tinjau</Button>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
