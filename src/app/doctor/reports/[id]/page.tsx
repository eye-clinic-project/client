/** /doctor/reports/[id] — edit, regenerate, send or download one report. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { ReportEditor } from "./_components/report-editor"

export const generateMetadata = pageMetadata("report")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function ReportPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <FreshOnVisit>
      <ReportEditor id={id} />
    </FreshOnVisit>
  )
}
