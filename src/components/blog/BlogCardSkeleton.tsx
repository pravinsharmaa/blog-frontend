import { Skeleton } from '@/components/ui/skeleton';

interface BlogCardSkeletonProps {
  featured?: boolean;
}

export const BlogCardSkeleton = ({ featured = false }: BlogCardSkeletonProps) => {
  if (featured) {
    return (
      <div className="glass rounded-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          <Skeleton className="aspect-video md:aspect-auto md:h-80" />
          <div className="p-8 space-y-4">
            <div className="flex gap-3">
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-24" />
            </div>
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <div className="flex justify-between pt-4">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      <Skeleton className="aspect-video" />
      <div className="p-5 space-y-3">
        <Skeleton className="h-5 w-16" />
        <Skeleton className="h-6 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex justify-between pt-3">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-16" />
        </div>
      </div>
    </div>
  );
};
