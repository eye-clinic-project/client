/** /doctor/reports — reports list (drafts and sent). */

import { pageMetadata } from "@/lib/i18n/metadata"

import { ReportsView } from "./_components/reports-view"

export const generateMetadata = pageMetadata("reports")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default function ReportsPage() {
  return <ReportsView />
}
