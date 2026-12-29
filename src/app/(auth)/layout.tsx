/**
 * Layout for the public auth pages (route group "(auth)": adds no URL segment).
 * Left: brand panel with product highlights (cached per language, see AuthPanel).
 * Right: theme + language switches and the page's form.
 */

import { getLocale } from "next-intl/server"
import { Suspense } from "react"

import { LanguageSelect } from "@/components/common/language-select"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { resolveLanguage } from "@/lib/i18n/language"

import { AuthPanel, AuthPanelFallback } from "./_components/auth-panel"

/** Reads the language cookie, then hands over to the cached panel. */
async function LocalizedAuthPanel() {
  return <AuthPanel language={resolveLanguage(await getLocale())} />
}

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-wrap bg-background text-foreground">
      <Suspense fallback={<AuthPanelFallback />}>
        <LocalizedAuthPanel />
      </Suspense>
      <section className="flex min-w-0 flex-[1_1_520px] items-center justify-center px-4 py-12 sm:px-6">
        <div className="flex w-full max-w-110 flex-col gap-7">
          <div className="flex items-center justify-between gap-4 md:justify-end">
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <LanguageSelect />
            </div>
          </div>
          {children}
        </div>
      </section>
    </div>
  )
}
