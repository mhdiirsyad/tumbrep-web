import DeleteDialogButton from "@/components/app/delete-dialog-button"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getAllStatistics } from "@/lib/actions/statistic.action"
import { Statistic } from "@/lib/db/schema/statistic"
import { Pencil, Plus } from "lucide-react"
import Link from "next/link"

export default async function AdminStatisticPage() {
    const { data: statistics } = await getAllStatistics()

    // Kelompokkan per tahun (sudah terurut desc dari action)
    const byYear = new Map<number, Statistic[]>()
    for (const stat of statistics ?? []) {
        const group = byYear.get(stat.year) ?? []
        group.push(stat)
        byYear.set(stat.year, group)
    }

    return (
        <div className="max-w-5xl mx-auto py-4 px-4 w-full">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-primary">Kelola Statistik</h1>
                <Link href="/admin/statistic/add">
                    <Button>
                        <Plus className="w-4 h-4 mr-1" /> Tambah Statistik
                    </Button>
                </Link>
            </div>

            {byYear.size === 0 ? (
                <div className="py-12 text-center">
                    <p className="text-gray-500">Belum ada data statistik. Tambahkan statistik pertama Anda.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-8">
                    {[...byYear.entries()].map(([year, stats]) => (
                        <div key={year}>
                            <h2 className="text-lg font-semibold text-on-surface mb-3">Tahun {year}</h2>
                            <div className="rounded-xl border overflow-hidden bg-white">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Kategori</TableHead>
                                            <TableHead>Label</TableHead>
                                            <TableHead className="text-right">Nilai</TableHead>
                                            <TableHead className="text-right">Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {stats.map((stat) => (
                                            <TableRow key={stat.id}>
                                                <TableCell>
                                                    <Badge variant="secondary">{stat.category}</Badge>
                                                </TableCell>
                                                <TableCell className="font-medium">{stat.label}</TableCell>
                                                <TableCell className="text-right">{stat.value.toLocaleString('id-ID')}</TableCell>
                                                <TableCell>
                                                    <div className="flex gap-2 justify-end">
                                                        <Link href={`/admin/statistic/${stat.id}/edit`}>
                                                            <Button variant="outline" size="icon-sm" aria-label={`Edit ${stat.label}`}>
                                                                <Pencil className="w-4 h-4" />
                                                            </Button>
                                                        </Link>
                                                        <DeleteDialogButton id={stat.id} name={`${stat.label} (${stat.year})`} type="statistic" size="icon" />
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
