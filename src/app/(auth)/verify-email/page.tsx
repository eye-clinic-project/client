/**
 * /verify-email?email=…[&send=1] — enter the 6-digit code sent by email.
 * `send=1` sends a fresh code on arrival (used when sign-in finds an unverified account).
 * Without an email there is nothing to verify → back to /sign-up.
 */

import { redirect } from "next/navigation"

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { VerifyEmailForm } from "./_components/verify-email-form"

export const generateMetadata = pageMetadata("verifyEmail")

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  const email = single(params.email) ?? ""
  if (!email) redirect("/sign-up")
  return (
    <FreshOnVisit>
      <VerifyEmailForm
        email={email}
        sendOnMount={single(params.send) === "1"}
      />
    </FreshOnVisit>
  )
}
