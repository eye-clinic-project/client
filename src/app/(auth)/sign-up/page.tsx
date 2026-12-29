/** /sign-up — create a patient or doctor account. */

import { googleEnabled } from "@/auth"
import { AuthTabs } from "@/components/auth/auth-tabs"
import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { SignUpForm } from "./_components/sign-up-form"

export const generateMetadata = pageMetadata("signUp")

export default function SignUpPage() {
  return (
    <FreshOnVisit>
      <AuthTabs active="sign-up" />
      <SignUpForm googleEnabled={googleEnabled} />
    </FreshOnVisit>
  )
}
