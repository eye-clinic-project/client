/** Outline of SidebarShell, shown while the role guard checks the session. */

import { Logo } from "@/components/brand/logo"
import { PageSkeleton } from "@/components/page/page-skeleton"

export function ShellSkeleton() {
  return (
    <div className="min-h-svh bg-background text-foreground lg:flex">
      <div className="flex h-16 items-center border-b border-border bg-surface px-4 lg:h-svh lg:w-[260px] lg:shrink-0 lg:items-start lg:border-e lg:border-b-0 lg:px-6 lg:py-6">
        <Logo size="sm" />
      </div>
      <div className="mx-auto w-full max-w-[1400px] min-w-0 flex-1 px-4 pt-7 pb-12 sm:px-10">
        <PageSkeleton />
      </div>
    </div>
  )
}
