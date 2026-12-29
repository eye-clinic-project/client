/** /complete-profile — last step for new Google users (proxy.ts keeps them here until it is done). */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { CompleteProfileForm } from "./_components/complete-profile-form"

export const generateMetadata = pageMetadata("completeProfile")

export default function CompleteProfilePage() {
  return (
    <FreshOnVisit>
      <CompleteProfileForm />
    </FreshOnVisit>
  )
}
