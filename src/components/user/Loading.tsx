import { Skeleton } from "@/components/ui/skeleton";

const Loading = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Left Column Skeleton */}
      <div className="lg:col-span-4 xl:col-span-3">
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>

      {/* Right Column Skeleton */}
      <div className="lg:col-span-8 xl:col-span-9 space-y-8">
        {/* Stats Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-[100px] rounded-xl" />
          ))}
        </div>
        
        {/* Charts Grid Skeleton */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          <Skeleton className="h-[400px] rounded-xl" />
          <Skeleton className="h-[400px] rounded-xl" />
          <Skeleton className="h-[400px] rounded-xl xl:col-span-2" />
        </div>
        
        {/* Repo List Skeleton */}
        <Skeleton className="h-[500px] rounded-xl" />
      </div>
    </div>
  );
};

export default Loading;
