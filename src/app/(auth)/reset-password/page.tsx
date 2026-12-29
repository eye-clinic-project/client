/** /reset-password?email=… — enter the emailed code and a new password. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { ResetPasswordForm } from "./_components/reset-password-form"

export const generateMetadata = pageMetadata("resetPassword")

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  return (
    <FreshOnVisit>
      <ResetPasswordForm defaultEmail={single(params.email) ?? ""} />
    </FreshOnVisit>
  )
}
