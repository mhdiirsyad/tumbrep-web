import { getAllMerchants } from "@/lib/actions/admin.action"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"
import { Store } from "@/lib/db/schema"
import { Link } from "lucide-react"

interface TablePaginationProps {
    totalItems: number
    itemsPerPage: number
    currentPage: number
    data: {
        stores: Store
        productCount: number
    }[]
    onPageChange: (page: number) => void
}
export default function TablePagination ({ totalItems, itemsPerPage, currentPage, data, onPageChange } : TablePaginationProps) {
    const totalPages = Math.ceil(totalItems / itemsPerPage)

    const handlePageChange = (page: number) => {
        if (page >= 1 && page <= totalPages) {
            onPageChange(page)
        }
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Nama Toko</TableHead>
                    <TableHead>WhatsApp</TableHead>
                    <TableHead>Jumlah Produk</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Aksi</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map(item => (
                    <TableRow key={item.stores.id}>
                        <TableCell>{item.stores.name}</TableCell>
                        <TableCell>{item.stores.whatsapp}</TableCell>
                        <TableCell>{item.productCount}</TableCell>
                        <TableCell>{item.stores.is_verified ? "Verified" : "Not Verified"}</TableCell>
                        <TableCell>
                            <Link href={`/admin/merchant/${item.stores.id}`} className="text-blue-500 hover:underline">
                                Details
                            </Link>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}