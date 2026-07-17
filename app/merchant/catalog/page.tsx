import ProductCard from '@/components/merchant/product-card';
import { Button } from '@/components/ui/button';
import { getMerchantProducts } from '@/lib/actions/product.action';
import { PlusCircle, PackageOpen } from 'lucide-react';
import Link from 'next/link';

export default async function CatalogProdukPage() {
  const { success, data: products, storeId } = await getMerchantProducts();

  if (!success || !storeId) {
    return <div>Terjadi kesalahan dalam memuat data toko.</div>;
  }

  // const handleDeleteProduct = async (productId: number) => {
  //   const result = await deleteProduct(productId)
  //   if(result.success) {
  //     toast.success('Produk Berhasil Dihapus')
  //   } 
  // }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header Halaman */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold">Katalog Produk</h1>
          <p className="text-muted-foreground mt-1">Kelola barang dagangan atau jasa yang Anda tawarkan.</p>
        </div>
        
        {/* Tombol Tambah Produk */}
        <Link href="/merchant/catalog/add">
          <Button className="flex items-center gap-2">
            <PlusCircle className="w-4 h-4 mr-2" />
            Tambah Produk
          </Button>
        </Link>
      </div>

      {/* Empty State jika belum ada produk */}
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-xl border border-dashed border-gray-300 text-center">
          <PackageOpen className="w-16 h-16 text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold">Belum ada produk</h3>
          <p className="text-gray-500 max-w-sm mt-2 mb-6">
            Toko Anda masih kosong. Ayo mulai unggah foto produk dan tarik minat pembeli!
          </p>
        </div>
      ) : (
        /* Grid Produk menggunakan Card Style */
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            // <div key={product.id} className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
            //   <div className="relative w-full h-48 bg-gray-100">
            //     <Image 
            //       src={product.imageUrl} 
            //       alt={product.name} 
            //       fill
            //       loading='eager'
            //       className="object-cover"
            //     />
            //   </div>
            //   <div className="p-4 flex flex-col flex-1">
            //     <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
            //     <p className="text-blue-600 font-medium mt-1">
            //       Rp {product.price.toLocaleString('id-ID')}
            //     </p>
            //     {product.description && (
            //       <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
            //     )}
                
            //     <div className="mt-auto pt-4 flex gap-2">
            //       <Button variant="outline" size="sm">Edit</Button>
            //       <Dialog>
            //         <DialogTrigger asChild>
            //           <Button variant="destructive" size="sm">
            //             Hapus
            //           </Button>
            //         </DialogTrigger>
            //         <DialogPortal>
            //           <DialogOverlay />
            //           <DialogContent>
            //             <DialogHeader>
            //               <DialogTitle>Confirm Deletion</DialogTitle>
            //             </DialogHeader>
            //             <p>Apakah Anda yakin ingin menghapus produk ini?</p>
            //             <DialogFooter>
            //               <DialogClose asChild>
            //                 <Button variant="outline">
            //                   Batal
            //                 </Button>
            //               </DialogClose>
            //               <DialogClose asChild>
            //                 <Button variant="destructive" onClick={() => handleDeleteProduct(product.id)}>
            //                   Hapus
            //                 </Button>
            //               </DialogClose>
            //             </DialogFooter>
            //           </DialogContent>
            //         </DialogPortal>
            //       </Dialog>
            //     </div>
            //   </div>
            // </div>
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      )}
    </div>
  );
}