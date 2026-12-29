"use client"

/** Shown when a page crashes while rendering. Used by the error.tsx files; "Retry" loads the page again. */

import { useEffect } from "react"

import { ErrorState } from "./states"

export function RouteError({
  error,
  retry,
}: {
  error: unknown
  retry: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return <ErrorState onRetry={retry} />
}
