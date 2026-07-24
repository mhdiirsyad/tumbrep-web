import { checkAuth } from "@/lib/auth/check-role"

export default async function ProductActions({ productId }: { productId: number }) {
    const user = await checkAuth()

    // Tombol edit/delete hanya untuk merchant & admin
    const canEdit = user && (user.role === "merchant" || user.role === "admin")

    return (
        <div className="flex gap-2">
            {/* Semua role bisa lihat */}
            <button className="px-4 py-2 bg-blue-600 text-white rounded">
                Lihat Detail
            </button>

            {/* Hanya merchant & admin */}
            {canEdit && (
                <>
                    <button className="px-4 py-2 bg-gray-600 text-white rounded">
                        Edit
                    </button>
                    <button className="px-4 py-2 bg-red-600 text-white rounded">
                        Hapus
                    </button>
                </>
            )}
        </div>
    )
}
