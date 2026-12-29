/** Full-screen logo shown while the session and language load. Part of the static shell: no cookies, no translations. */

import { Logo } from "@/components/brand/logo"

export function AppSplash() {
  return (
    <div
      aria-busy="true"
      className="flex min-h-svh items-center justify-center bg-background text-foreground"
    >
      <Logo className="animate-pulse" />
    </div>
  )
}
