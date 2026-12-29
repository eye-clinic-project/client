/**
 * /admin — doctor verification queue.
 * `?doctor=<id>` opens that doctor's review directly (used by notification links).
 */

import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

import { AdminQueue } from "./_components/admin-queue"

export const generateMetadata = pageMetadata("admin")

export default async function AdminPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const params = await searchParams
  return (
    <FreshOnVisit>
      <AdminQueue initialId={single(params.doctor) ?? null} />
    </FreshOnVisit>
  )
}
