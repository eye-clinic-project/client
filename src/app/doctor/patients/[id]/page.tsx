/** /doctor/patients/[id] — one patient's record, history, reports, visits and notes. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { PatientDetail } from "./_components/patient-detail"

export const generateMetadata = pageMetadata("patient")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function PatientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <FreshOnVisit>
      <PatientDetail id={id} />
    </FreshOnVisit>
  )
}
