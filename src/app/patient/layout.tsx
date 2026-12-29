/**
 * Patient area layout (server): role guard, then
 * chat socket connection, push registration and the patient frame.
 *
 * The guard reads the session cookie, so it runs inside <Suspense>. Nothing in the
 * area renders until it has passed.
 */

import { Suspense } from "react"

import { PatientShell } from "@/components/layout/patient-shell"
import { PushRegistrar } from "@/components/layout/push-registrar"
import { ShellSkeleton } from "@/components/layout/shell-skeleton"
import { requireRole } from "@/lib/auth/require-role"
import { ChatSocketProvider } from "@/lib/socket/chat-socket-provider"

async function PatientArea({ children }: { children: React.ReactNode }) {
  const profile = await requireRole("patient")
  return (
    <ChatSocketProvider>
      <PushRegistrar />
      <PatientShell profile={profile}>{children}</PatientShell>
    </ChatSocketProvider>
  )
}

export default function PatientLayout({ children }: LayoutProps<"/patient">) {
  return (
    <Suspense fallback={<ShellSkeleton />}>
      <PatientArea>{children}</PatientArea>
    </Suspense>
  )
}
