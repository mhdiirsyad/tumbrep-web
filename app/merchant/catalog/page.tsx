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
            <ProductCard product={product} key={product.id} isAuth={true} role="merchant" />
            // <Link href={`/merchant/catalog/${product.id}`} key={product.id}>
            // </Link>
          ))}
        </div>
      )}
    </div>
  );
}