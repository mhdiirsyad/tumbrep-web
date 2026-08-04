import VerifyButton from "@/components/app/verify-button";
import ProductCard from "@/components/merchant/product-card";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { getMerchantById } from "@/lib/actions/admin.action";
import { VerifiedIcon, X } from "lucide-react";

export default async function AdminMerchantDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const storeId = Number(id)
    const { success, data } = await getMerchantById(storeId)

    return (
        <div className="max-w-5xl mx-auto py-4 w-full">
            {!success || !data ? (
                <p className="text-gray-500">Merchant {id} tidak ditemukan {String(success)} {data?.merchant.name}</p>
                // <p>hi</p>
            ) : (
                <div>
                    <Card className="flex flex-col gap-4">
                        <CardContent className="flex flex-col gap-2 items-center justify-center">
                            <div className="flex flex-col gap-2 items-center justify-center">
                                <Avatar className="w-24 h-24">
                                    <AvatarImage src={data.merchant?.profile || 'default.png'} alt="Profile" />
                                </Avatar>
                                <div className="flex flex-col gap-1 items-start justify-center">
                                    <div className="flex flex-row flex-wrap items-center justify-center gap-2">
                                        <p className="font-semibold text-xl">{data.merchant?.name}</p>
                                        <Badge className={`${data.merchant?.is_verified ? 'bg-primary' : 'bg-error'}`}>
                                            {data.merchant?.is_verified ? (
                                                <div className="flex flex-row gap-2">
                                                    <VerifiedIcon className="w-4 h-4" data-icon="inline-start" />
                                                    Verified
                                                </div>
                                            ) : (
                                                <div className="flex flex-row gap-2">
                                                    <X className="w-4 h-4" />
                                                    Not Verified
                                                </div>
                                            )}
                                        </Badge>
                                    </div>
                                    <p><strong>Pemilik:</strong> {data.user?.user_metadata?.full_name || 'N/A'}</p>
                                    <p><strong>Email:</strong> {data.user?.email || 'N/A'}</p>
                                    <p><strong>WhatsApp:</strong> {data.merchant?.whatsapp}</p>
                                    {data.merchant?.description && (
                                        <div className="w-full mt-4">
                                            <p className="font-semibold mb-2">Deskripsi:</p>
                                            <p className="text-sm text-on-surface-variant">{data.merchant.description}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                        <CardFooter className="w-full flex flex-row items-center justify-end">
                            <VerifyButton storeId={storeId} isVerified={data.merchant.is_verified!} />
                        </CardFooter>
                    </Card>
                    <Card className="mt-4">
                        <CardHeader>
                            <CardTitle>Produk</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {/* Product content goes here */}
                            {data.merchant.products.length === 0 ? (
                                <p className="text-gray-500">Belum ada produk</p>
                            ) : (
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {data.merchant.products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}