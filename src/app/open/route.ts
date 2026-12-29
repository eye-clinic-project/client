/**
 * GET /open?link=… — landing URL for push-notification clicks
 * (see public/firebase-messaging-sw.js).
 *
 * `link` is the backend link of the notification. We make sure the user is signed
 * in (keeping this URL as callbackUrl), then redirect to the matching page for
 * their role via notificationRoute(). There is nothing to render, so this is a
 * route handler and answers with a plain HTTP redirect.
 */

import { redirect } from "next/navigation"
import type { NextRequest } from "next/server"

import { auth } from "@/auth"
import { notificationRoute } from "@/lib/notification-link"

export async function GET(request: NextRequest) {
  const link = request.nextUrl.searchParams.get("link")
  const session = await auth()
  const role = session?.profile?.role
  if (!role || !session?.accessToken) {
    const back = `/open?link=${encodeURIComponent(link ?? "")}`
    redirect(`/sign-in?callbackUrl=${encodeURIComponent(back)}`)
  }
  redirect(notificationRoute(role, link))
}
