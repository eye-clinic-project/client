/** /patient/appointments/[id] — one visit, with cancel/reschedule requests. */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"

import { VisitDetail } from "./_components/visit-detail"

export const generateMetadata = pageMetadata("visit")

export default async function VisitPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return (
    <FreshOnVisit>
      <VisitDetail id={id} />
    </FreshOnVisit>
  )
}
