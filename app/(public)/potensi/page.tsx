import SearchPotensiComponent from "@/components/app/potensi/search-potensi";
import { getAllPotensi } from "@/lib/actions/potensi.action";

export default async function AdminPotensiPage() {
    const { potensi: initialPotensi } = await getAllPotensi("");
    return (
        <SearchPotensiComponent initialPotensi={initialPotensi} isAdmin={false}/>
    )
}