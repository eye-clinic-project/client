"use client"

/**
 * Remounts its children on every new visit to the page.
 *
 * With Cache Components, Next.js keeps the last few pages mounted but hidden, so
 * their state survives navigation. That is what we want for lists (filters, tabs),
 * but not for pages that start from the URL (`?patient=`) or hold forms and dialogs:
 * those must never open with the previous patient or a half-finished dialog.
 * The browser's back/forward buttons still restore the page as it was left.
 */

import { useRouter } from "next/navigation"
import { Fragment, type ReactNode } from "react"

export function FreshOnVisit({ children }: { children: ReactNode }) {
  const { bfcacheId } = useRouter()
  return <Fragment key={bfcacheId}>{children}</Fragment>
}
