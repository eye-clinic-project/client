/**
 * /doctor/messages — chat with patients.
 * `?c=<conversationId>` opens a conversation; `?with=<userId>` starts/opens one with that user.
 */

import { ChatView } from "@/components/chat/chat-view"
import { FreshOnVisit } from "@/components/page/fresh-on-visit"
import { requireRole } from "@/lib/auth/require-role"
import { pageMetadata } from "@/lib/i18n/metadata"
import { single, type SearchParams } from "@/lib/search-params"

export const generateMetadata = pageMetadata("messages")

// DoctorShell hides this page until the license is approved, so Next.js can't check
// it for instant navigation. This only turns the check off; loading is unchanged.
export const instant = false

export default async function DoctorMessagesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const [profile, params] = await Promise.all([
    requireRole("doctor"),
    searchParams,
  ])
  return (
    <FreshOnVisit>
      <ChatView
        role="doctor"
        selfId={profile.id}
        basePath="/doctor/messages"
        initialConversationId={single(params.c)}
        startWithUserId={single(params.with)}
      />
    </FreshOnVisit>
  )
}
