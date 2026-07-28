import { Skeleton } from "@/components/ui/skeleton";

export default function ProductDetailSkeleton() {
  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden flex flex-col">
      {/* Image skeleton */}
      <Skeleton className="w-full h-48" />
      
      {/* Content skeleton */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        {/* Title skeleton */}
        <Skeleton className="h-6 w-3/4" />
        
        {/* Price skeleton */}
        <Skeleton className="h-5 w-1/4 mt-1" />
      </div>
    </div>
  );
}
