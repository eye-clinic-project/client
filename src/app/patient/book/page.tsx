/** /patient/book?doctor=<id> — book an appointment. `doctor` preselects one of my doctors. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { BookingForm } from "./_components/booking-form"

export const generateMetadata = pageMetadata("book")

export default async function BookPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  return (
    <FreshOnVisit>
      <BookingForm initialDoctorId={single(params.doctor) ?? null} />
    </FreshOnVisit>
  )
}
