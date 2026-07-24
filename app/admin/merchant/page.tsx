
import { getAllMerchants } from "@/lib/actions/admin.action";
import SearchMerchant from "@/components/app/search-merchant";

export default async function AdminMerchantPage() {
    const { success, data, error } = await getAllMerchants();
    // if (!success || !data || data.length === 0) {
    //     return (
    //         <div className="max-w-5xl mx-auto py-12 text-center">
    //             <p className="text-gray-500">Tidak ada merchant</p>
    //             {error && <p className="text-red-500 mt-2">{error}</p>}
    //         </div>
    //     )
    // }

    return (
        <div className="max-w-5xl mx-auto py-4 w-full">
            {/* Search Bar */}
            {/* <div className="mb-6 w-full px-4">
                <InputGroup className="border-2 border-primary">
                    <InputGroupInput
                        type="text"
                        placeholder="Cari produk..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        disabled={isLoading}
                    />
                    <InputGroupAddon>
                        {isLoading ? (
                            <div className="animate-spin">
                                <Search className="w-5 h-5" />
                            </div>
                        ) : (
                            <Search />
                        )}
                    </InputGroupAddon>
                </InputGroup>
            </div> */}

            {/* Grid Produk */}
            <SearchMerchant initialMerchants={data} />
            {/* <TablePagination totalItems={data.length} itemsPerPage={12} currentPage={1} onPageChange={() => {}} data={data} /> */}
        </div>
    )
}