'use client'

import { useState, useTransition } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { deleteArticle } from "@/lib/actions/article.action"
import { deleteTourPackage } from "@/lib/actions/tour-dest.action"
import { deleteDestination } from "@/lib/actions/destination.action"
import { deleteStatistic } from "@/lib/actions/statistic.action"
import { Trash2 } from "lucide-react"
import { deletePotensi } from "@/lib/actions/potensi.action"

interface DeleteDialogButtonProps {
    id: number
    name: string
    type: 'article' | 'tour' | 'destination' | 'statistic' | 'potensi'
    /** ukuran tombol trigger */
    size?: 'sm' | 'icon'
}

const DELETE_ACTIONS = {
    article: { action: deleteArticle, label: 'artikel', successMsg: 'Artikel berhasil dihapus' },
    tour: { action: deleteTourPackage, label: 'paket wisata', successMsg: 'Paket wisata berhasil dihapus' },
    destination: { action: deleteDestination, label: 'destinasi', successMsg: 'Destinasi berhasil dihapus' },
    statistic: { action: deleteStatistic, label: 'statistik', successMsg: 'Statistik berhasil dihapus' },
    potensi: { action: deletePotensi, label: 'potensi', successMsg: 'Potensi berhasil dihapus' },
} as const

/**
 * Tombol hapus + dialog konfirmasi, reusable untuk artikel & paket wisata.
 */
export default function DeleteDialogButton({ id, name, type, size = 'sm' }: DeleteDialogButtonProps) {
    const { action, label, successMsg } = DELETE_ACTIONS[type]
    const [isPending, startTransition] = useTransition()

    const handleDelete = async () => {
        startTransition(async () => {
            const result = await action(id)
            if (result.success) {
                toast.success(successMsg, { position: 'top-right' })
            } else {
                toast.error(result.error || `Gagal menghapus ${label}`, { position: 'top-right' })
            }
        })
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="destructive" size={size}>
                    {size === 'icon' ? <Trash2 className="w-4 h-4" /> : 'Hapus'}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Konfirmasi Hapus</DialogTitle>
                </DialogHeader>
                <p>Apakah Anda yakin ingin menghapus {label} <span className="font-semibold">{name}</span>?</p>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Batal</Button>
                    </DialogClose>
                    <DialogClose asChild>
                        <Button variant="destructive" onClick={handleDelete} disabled={isPending}>
                            {isPending ? 'Menghapus...' : 'Hapus'}
                        </Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
