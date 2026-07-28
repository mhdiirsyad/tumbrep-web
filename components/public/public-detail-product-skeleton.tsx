import { Skeleton } from "@/components/ui/skeleton";

export default function PublicDetailProductSkeleton() {
  return (
    <div className="max-w-full py-8 md:mx-auto md:px-8">
      {/* Back button skeleton */}
      <Skeleton className="h-4 w-32 mb-6 ml-4" />

      <div className="bg-white border shadow-sm overflow-hidden flex flex-col md:flex-row">
        {/* Image skeleton */}
        <div className="md:w-1/2 relative h-72 md:h-auto bg-gray-100">
          <Skeleton className="w-full h-full" />
        </div>

        {/* Detail skeleton */}
        <div className="md:w-1/2 p-6 md:p-8 flex flex-col gap-4">
          {/* Title skeleton */}
          <Skeleton className="h-8 w-3/4" />

          {/* Price skeleton */}
          <Skeleton className="h-10 w-1/2 mt-2" />

          {/* Description section skeleton */}
          <div className="mt-4">
            <Skeleton className="h-6 w-1/3 mb-3" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </div>

          {/* Divider skeleton */}
          <Skeleton className="h-px w-full my-4" />

          {/* Store info skeleton */}
          <div className="flex flex-col gap-3 mb-8">
            <Skeleton className="h-4 w-1/4" />
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border">
              <Skeleton className="w-12 h-12 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
          </div>

          {/* Button skeleton */}
          <div className="mt-auto">
            <Skeleton className="h-12 w-full rounded-lg" />
            <Skeleton className="h-3 w-3/4 mt-3 mx-auto" />
          </div>
        </div>
      </div>
    </div>
  );
}
