/** /doctor/appointments — weekly availability calendar and patients' change requests. */

import { pageMetadata } from "@/lib/i18n/metadata"

import { AppointmentsView } from "./_components/appointments-view"

export const generateMetadata = pageMetadata("appointments")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default function AppointmentsPage() {
  return <AppointmentsView />
}
