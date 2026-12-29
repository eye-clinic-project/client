/** /patient/appointments — my visits (upcoming / past). */

import { pageMetadata } from "@/lib/i18n/metadata"

import { VisitsView } from "./_components/visits-view"

export const generateMetadata = pageMetadata("visits")

export default function VisitsPage() {
  return <VisitsView />
}
