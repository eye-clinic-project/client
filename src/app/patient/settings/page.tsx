/** /patient/settings — profile, medical info, notifications, security, preferences. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { PatientSettings } from "./_components/patient-settings"

export const generateMetadata = pageMetadata("settings")

export default function PatientSettingsPage() {
  return (
    <FreshOnVisit>
      <PatientSettings />
    </FreshOnVisit>
  )
}
