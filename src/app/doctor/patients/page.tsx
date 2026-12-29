/**
 * /doctor/patients — my patients, and search to assign existing ones.
 * `?search=` prefills the search; `?add=1` opens the "add patient" panel.
 */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { PatientsView } from "./_components/patients-view"

export const generateMetadata = pageMetadata("patients")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function PatientsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  return (
    <FreshOnVisit>
      <PatientsView
        initialSearch={single(params.search) ?? ""}
        initialAdd={single(params.add) === "1"}
      />
    </FreshOnVisit>
  )
}
