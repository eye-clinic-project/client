/** /doctor/analyses/new?patient=<id> — upload a fundus image. `patient` preselects the patient. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { NewAnalysisForm } from "./_components/new-analysis-form"

export const generateMetadata = pageMetadata("newAnalysis")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function NewAnalysisPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  return (
    <FreshOnVisit>
      <NewAnalysisForm initialPatientId={single(params.patient) ?? ""} />
    </FreshOnVisit>
  )
}
