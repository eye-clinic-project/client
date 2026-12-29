/** "/" has no content: send the user to their role home, or to sign-in. */

import { redirect } from "next/navigation"

import { ROLE_HOME } from "@/lib/auth/constants"
import { getSession } from "@/lib/auth/session"

export default async function Page() {
  const session = await getSession()
  const role = session?.profile?.role
  redirect(role && session?.accessToken ? ROLE_HOME[role] : "/sign-in")
}
