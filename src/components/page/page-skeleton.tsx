/** Placeholder for a page's content while it loads. Rendered by the loading.tsx files. */

import { Skeleton } from "@/components/ui/skeleton"

export function PageSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-56 rounded-none" />
        <Skeleton className="h-4 w-80 max-w-full rounded-none" />
      </div>
      <Skeleton className="h-96 w-full rounded-none" />
    </div>
  )
}
