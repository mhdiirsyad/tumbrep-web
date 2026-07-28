
import { getAllMerchants } from "@/lib/actions/admin.action";
import SearchMerchant from "@/components/app/search-merchant";

export default async function AdminMerchantPage() {
    const { data } = await getAllMerchants();

    return (
        <div className="max-w-5xl mx-auto py-4 w-full">
            {/* Grid Produk */}
            <SearchMerchant initialMerchants={data} />
        </div>
    )
}