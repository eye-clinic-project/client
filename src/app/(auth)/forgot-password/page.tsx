/** /forgot-password — request a password reset code by email. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { ForgotPasswordForm } from "./_components/forgot-password-form"

export const generateMetadata = pageMetadata("forgotPassword")

export default function ForgotPasswordPage() {
  return (
    <FreshOnVisit>
      <ForgotPasswordForm />
    </FreshOnVisit>
  )
}
