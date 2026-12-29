/** /doctor/analyses — all analyses with filters, AI status and retry. */

import { pageMetadata } from "@/lib/i18n/metadata"

import { AnalysesView } from "./_components/analyses-view"

export const generateMetadata = pageMetadata("analyses")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default function AnalysesPage() {
  return <AnalysesView />
}
