import { Skeleton } from "@/components/ui/skeleton";

export default function ContentSkeleton() {
  return (
    <div className="space-y-4 p-6" role="status" aria-label="Memuat">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-4 w-72" />
      <div className="grid gap-4 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-28 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
