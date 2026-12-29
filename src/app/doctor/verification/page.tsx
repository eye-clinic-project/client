/** /doctor/verification — submit the medical license and follow the admin's review. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { VerificationView } from "./_components/verification-view"

export const generateMetadata = pageMetadata("verification")

export default function VerificationPage() {
  return (
    <FreshOnVisit>
      <VerificationView />
    </FreshOnVisit>
  )
}
