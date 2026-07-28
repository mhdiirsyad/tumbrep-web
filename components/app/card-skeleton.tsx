import { Card, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Skeleton } from "../ui/skeleton";

export default function CardSkeleton() {
    return (
        <>
            {[...Array(6)].map((_, index) => (
                <Card key={index} className="w-full gap-4 overflow-hidden pt-0 h-full">
                    <div className="relative aspect-video w-full bg-surface-container">
                        <Skeleton className="w-full h-full" />
                    </div>
                    <CardHeader>
                        <CardTitle className="line-clamp-2 text-lg font-bold leading-tight">
                            <Skeleton className="w-2/3 h-full" />
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                            <Skeleton className="w-3/4 h-full" />
                        </CardDescription>
                    </CardHeader>
                </Card>
            ))}
        </>
    )
}