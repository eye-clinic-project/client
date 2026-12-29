/** The signed-in user's session for server components. Use this instead of calling auth() directly. */

import "server-only"

import { cacheLife } from "next/cache"
import type { Session } from "next-auth"

import { auth } from "@/auth"

/**
 * Cached with "use cache: private": the result belongs to one user, is never stored
 * on the server between requests, and only lets their own browser reuse a page it has
 * already loaded (up to 5 minutes, gone on reload or router.refresh()).
 *
 * auth() needs this. It creates random values on every call, which Next.js does not
 * allow outside a cache while it prepares a page for instant navigation.
 *
 * It is not the security boundary: proxy.ts checks the live cookie on every request,
 * and the backend checks the access token.
 */
export async function getSession(): Promise<Session | null> {
  "use cache: private"
  cacheLife("minutes")
  return auth()
}
