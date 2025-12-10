import { Skeleton } from "./skeleton";

interface ProductGridSkeletonProps {
  count?: number;
}

/**
 * 상품 그리드용 로딩 스켈레톤
 */
export function ProductGridSkeleton({ count = 10 }: ProductGridSkeletonProps) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="overflow-hidden rounded-lg bg-gray-50">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-2 p-2">
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-2 w-2/3" />
            <Skeleton className="h-2 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
