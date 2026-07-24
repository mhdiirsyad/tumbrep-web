import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50">
            <div className="text-center">
                <h1 className="text-6xl font-bold text-gray-900 mb-2">403</h1>
                <p className="text-xl text-gray-600 mb-4">Tidak Memiliki Akses</p>
                <p className="text-gray-500 mb-8 max-w-md">
                    Anda tidak memiliki izin untuk mengakses halaman ini. Hubungi administrator jika Anda merasa ini adalah kesalahan.
                </p>
                <div className="flex gap-4 justify-center">
                    <Link href="/">
                        <Button variant="outline">Kembali ke Beranda</Button>
                    </Link>
                    <Link href="/auth/sign-in">
                        <Button>Login Dengan Akun Lain</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
