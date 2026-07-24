'use client'

import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { deleteProduct } from '@/lib/actions/product.action';
import { Product } from '@/lib/db/schema/product';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Separator } from '../ui/separator';
import { Store } from 'lucide-react';
import { Store as Merchant } from '@/lib/db/schema/store';

interface ProductCardProps {
  product: Product;
  store?: Merchant;
  isAuth?: boolean;
  role?: 'admin' | 'merchant';
}

export default function ProductCard({ product, store, isAuth = false, role }: ProductCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const baseUrl = role === 'admin' ? '/admin/merchant' : role === 'merchant' ? '/merchant' : '';

  const handleDelete = async () => {
    setIsDeleting(true);
    const result = await deleteProduct(product.id);
    if (result.success) {
      toast.success('Produk Berhasil Dihapus', { position: 'top-right' });
    } else {
      toast.error(result.error || 'Gagal menghapus produk', { position: 'top-right' });
    }
    setIsDeleting(false);
  };

  const card = (
    <Card className="mx-auto w-full max-w-sm gap-4 overflow-hidden pt-0" size="sm">
      <div className="relative aspect-square w-full">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover w-auto h-auto"
        />
      </div>
      <CardHeader>
        <CardTitle className="line-clamp-1 text-xl! font-bold">{product.name}</CardTitle>
        {store && (
          <CardDescription className="line-clamp-2 flex items-center gap-1 text-secondary text-lg font-medium">
            <Store size={20} /> {store.name}
          </CardDescription>
        )}
        <Separator className="my-2" />
        <p className="font-semibold text-primary text-xl mt-2">
          Rp {product.price.toLocaleString('id-ID')}
        </p>
      </CardHeader>

      {isAuth && (<CardFooter className="">
        <div className="w-full flex gap-2 justify-end">
          <Link href={`${baseUrl}/catalog/${product.id}/edit`}>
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
      </CardFooter>
      )}
    </Card>
  );

  // Halaman publik: kartu jadi link ke detail produk
  if (!isAuth) {
    return <Link href={`${baseUrl}/catalog/${product.id}`}>{card}</Link>;
  }
  return card;
}
