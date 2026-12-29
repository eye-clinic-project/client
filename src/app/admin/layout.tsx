/**
 * Admin area layout (server): role guard, then
 * the admin frame. (No chat/push for admins.).
 *
 * The guard reads the session cookie, so it runs inside <Suspense>. Nothing in the
 * area renders until it has passed.
 */

import { Suspense } from "react"

import { AdminShell } from "@/components/layout/admin-shell"
import { ShellSkeleton } from "@/components/layout/shell-skeleton"
import { requireRole } from "@/lib/auth/require-role"

async function AdminArea({ children }: { children: React.ReactNode }) {
  const profile = await requireRole("admin")
  return <AdminShell profile={profile}>{children}</AdminShell>
}

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <AdminArea>{children}</AdminArea>
    </Suspense>
  )
}
