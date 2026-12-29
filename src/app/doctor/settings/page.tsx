/** /doctor/settings — profile, clinic, license, security, preferences, notifications. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { DoctorSettings } from "./_components/doctor-settings"

export const generateMetadata = pageMetadata("settings")

export default function DoctorSettingsPage() {
  return (
    <FreshOnVisit>
      <DoctorSettings />
    </FreshOnVisit>
  )
}
