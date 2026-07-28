import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getAdminDashboardCounts } from "@/lib/actions/dashboard.action"
import { ArrowRight, ChartColumn, MapPin, MountainSnow, Newspaper, Store, TriangleAlert } from "lucide-react"
import Link from "next/link"
import { Suspense } from "react"
import DashboardDetailsSection from "@/components/admin/dashboard-details-section"
import DashboardDetailsSkeleton from "@/components/admin/dashboard-details-skeleton"

export const metadata = {
    title: "Tumbrep | Admin Dashboard",
    description: "Ringkasan fitur admin",
}

export default async function AdminDashboardPage() {
    const { data: summary, error } = await getAdminDashboardCounts()

    if (!summary) {
        return (
            <div className="max-w-5xl mx-auto py-12 px-4 text-center">
                <p className="text-gray-500">Gagal memuat ringkasan{error ? `: ${error}` : ''}.</p>
            </div>
        )
    }

    // Kartu ringkasan per fitur admin
    const summaryCards = [
        {
            title: 'Berita',
            icon: <Newspaper className="w-5 h-5" />,
            value: summary.article.total,
            detail: 'artikel dipublikasikan',
            href: '/admin/article',
        },
        {
            title: 'Destinasi',
            icon: <MapPin className="w-5 h-5" />,
            value: summary.destination.total,
            detail: `${summary.destination.withLocation} punya titik lokasi`,
            href: '/admin/destination',
        },
        {
            title: 'Merchant',
            icon: <Store className="w-5 h-5" />,
            value: summary.merchant.total,
            detail: `${summary.merchant.unverified} menunggu verifikasi`,
            alert: summary.merchant.unverified > 0,
            href: '/admin/merchant',
        },
        {
            title: 'Statistik',
            icon: <ChartColumn className="w-5 h-5" />,
            value: summary.statistic.total,
            detail: summary.statistic.latestYear ? `data terbaru ${summary.statistic.latestYear}` : 'belum ada data',
            href: '/admin/statistic',
        },
        {
            title: 'Paket Wisata',
            icon: <MountainSnow className="w-5 h-5" />,
            value: summary.tour.total,
            detail: 'paket ditawarkan',
            href: '/admin/tour',
        },
    ]

    return (
        <div className="max-w-5xl mx-auto py-4 px-4 w-full flex flex-col gap-8">
            <h1 className="text-2xl font-bold text-primary">Dashboard Admin</h1>

            {/* Grid ringkasan - render langsung, tidak perlu wait */}
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                {summaryCards.map((card) => (
                    <Link key={card.title} href={card.href} className="group">
                        <Card className="h-full transition-shadow hover:shadow-md gap-3">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div className="w-10 h-10 rounded-full bg-primary-container/40 text-primary flex items-center justify-center">
                                        {card.icon}
                                    </div>
                                    {card.alert && (
                                        <Badge variant="destructive" className="gap-1">
                                            <TriangleAlert className="w-3 h-3" />
                                            {summary.merchant.unverified}
                                        </Badge>
                                    )}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <span className="text-3xl font-bold text-on-surface block">{card.value.toLocaleString('id-ID')}</span>
                                <span className="font-semibold text-on-surface">{card.title}</span>
                                <p className="text-xs text-on-surface-variant mt-1">{card.detail}</p>
                                <span className="text-xs text-primary flex items-center gap-1 mt-2 group-hover:underline">
                                    Kelola <ArrowRight className="w-3 h-3" />
                                </span>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>

            {/* Detail section dengan Suspense - load lambat, user sudah bisa lihat summary */}
            <Suspense fallback={<DashboardDetailsSkeleton />}>
                <DashboardDetailsSection />
            </Suspense>
        </div>
    )
}
