/**
 * Next.js config. The next-intl plugin points to src/i18n/request.ts for
 * per-request locale + messages. Why each option is on: docs/10-rendering-and-caching.md
 */

import type { NextConfig } from "next"
import createNextIntlPlugin from "next-intl/plugin"

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts")

const nextConfig: NextConfig = {
  // Static shell first, per-request parts stream in behind <Suspense>; enables "use cache".
  cacheComponents: true,
  // Links prefetch one reusable shell per route instead of one payload per link.
  partialPrefetching: true,
  // Automatic memoization of components and hooks.
  reactCompiler: true,
  // <Link href> and router.push() only accept routes that exist.
  typedRoutes: true,
}

export default withNextIntl(nextConfig)
