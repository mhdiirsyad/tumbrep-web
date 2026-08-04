import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Potensi } from "@/lib/db/schema";
import { MountainSnow } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DeleteDialogButton from "../delete-dialog-button";

interface PotensiCardProps {
    potensi: Potensi
    isAdmin?: boolean
}
export default function PotensiCard({ potensi, isAdmin }: PotensiCardProps) {
    const card = (
        <Card className="w-full gap-4 overflow-hidden pt-0 h-full">
            <div className="relative aspect-video w-full bg-surface-container">
                {potensi.img_url ? (
                    <Image
                        src={potensi.img_url}
                        alt={potensi.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <MountainSnow className="w-10 h-10 text-outline" />
                    </div>
                )}
            </div>
            <CardHeader>
                <CardTitle className="line-clamp-1 text-lg font-bold">{potensi.title}</CardTitle>
            </CardHeader>

            {isAdmin && (
                <CardFooter>
                    <div className="w-full flex gap-2 justify-end">
                        <Link href={`/admin/potensi/${potensi.slug}`}>
                            <Button variant="outline" size="sm">Edit</Button>
                        </Link>
                        <DeleteDialogButton id={potensi.id} name={potensi.title} type="potensi" />
                    </div>
                </CardFooter>
            )}
        </Card>
    )

    if (!isAdmin) {
        return <Link href={`/potensi/${potensi.slug}`} className="block h-full">{card}</Link>
    }
    return card
}