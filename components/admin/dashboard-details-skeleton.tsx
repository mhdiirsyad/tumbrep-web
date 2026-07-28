import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Newspaper, Store } from "lucide-react"

export default function DashboardDetailsSkeleton() {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* Latest Articles Skeleton */}
      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Newspaper className="w-4 h-4 text-primary" /> Berita Terbaru
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              {i > 1 && <Skeleton className="h-px w-full mb-3" />}
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Pending Verification Skeleton */}
      <Card className="gap-3">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Store className="w-4 h-4 text-primary" /> Menunggu Verifikasi
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              {i > 1 && <Skeleton className="h-px w-full mb-3" />}
              <div className="flex items-center justify-between gap-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-8 w-16" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
