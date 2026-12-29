/**
 * Doctor area layout (server): role guard, then
 * chat socket connection, push registration and the doctor frame (with the
 * license verification gate, see DoctorShell).
 *
 * The guard reads the session cookie, so it runs inside <Suspense>. Nothing in the
 * area renders until it has passed.
 */

import { Suspense } from "react"

import { DoctorShell } from "@/components/layout/doctor-shell"
import { PushRegistrar } from "@/components/layout/push-registrar"
import { ShellSkeleton } from "@/components/layout/shell-skeleton"
import { requireRole } from "@/lib/auth/require-role"
import { ChatSocketProvider } from "@/lib/socket/chat-socket-provider"

async function DoctorArea({ children }: { children: React.ReactNode }) {
  const profile = await requireRole("doctor")
  return (
    <ChatSocketProvider>
      <PushRegistrar />
      <DoctorShell profile={profile}>{children}</DoctorShell>
    </ChatSocketProvider>
  )
}

export default function DoctorLayout({ children }: LayoutProps<"/doctor">) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <DoctorArea>{children}</DoctorArea>
    </Suspense>
  )
}
