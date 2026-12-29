/** /doctor/analyses/[id] — one analysis: AI result, heatmap, history and the doctor's review. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { AnalysisReview } from "./_components/analysis-review"

export const generateMetadata = pageMetadata("analysis")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function AnalysisPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <FreshOnVisit>
      <AnalysisReview id={id} />
    </FreshOnVisit>
  )
}
