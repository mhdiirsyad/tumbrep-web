'use client'

import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { deleteProduct } from '@/lib/actions/product.action';
import { Product } from '@/lib/db/schema/product';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

export default function ProductCard({ product }: { product: Product }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteProduct(product.id);
    if (result.success) {
      toast.success('Produk Berhasil Dihapus');
    } else {
      toast.error(result.error || 'Gagal menghapus produk');
    }
    setIsDeleting(false);
  };

  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
      <div className="relative w-full h-48 bg-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          quality={75}
          loading="eager"
          className="object-cover"
        />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-lg line-clamp-1">{product.name}</h3>
        <p className="text-blue-600 font-medium mt-1">
          Rp {product.price.toLocaleString('id-ID')}
        </p>
        {product.description && (
          <p className="text-sm text-gray-500 mt-2 line-clamp-2">{product.description}</p>
        )}

        <div className="mt-auto pt-4 flex gap-2">
          <Link href={`/merchant/catalog/${product.id}/edit`}>
            <Button variant="outline" size="sm">Edit</Button>
          </Link>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                Hapus
              </Button>
            </DialogTrigger>
            <DialogPortal>
              <DialogOverlay />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Konfirmasi Hapus</DialogTitle>
                </DialogHeader>
                <p>Apakah Anda yakin ingin menghapus produk {product.name}?</p>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">
                      Batal
                    </Button>
                  </DialogClose>
                  <DialogClose asChild>
                    <Button variant="destructive" onClick={handleDelete} disabled={isDeleting}>
                      {isDeleting ? 'Menghapus...' : 'Hapus'}
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </DialogPortal>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
