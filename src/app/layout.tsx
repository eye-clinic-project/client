/**
 * Root layout (server component) — wraps every page.
 *
 * Two parts:
 * - The static shell (html, fonts, theme, splash) is prerendered at build time and
 *   is the same for everyone, so it must not read cookies.
 * - RequestProviders reads the session and locale cookies, so it sits inside
 *   <Suspense> and streams in; AppSplash shows until it is ready.
 */

import type { Metadata } from "next"
import { Geist_Mono, Inter } from "next/font/google"
import { NextIntlClientProvider } from "next-intl"
import { getLocale } from "next-intl/server"
import { Suspense } from "react"

import "./globals.css"
import { AppSplash } from "@/components/layout/app-splash"
import { AppProviders } from "@/components/providers/app-providers"
import { ThemeProvider } from "@/components/providers/theme-provider"
import en from "@/i18n/messages/en/meta.json"
import { getSession } from "@/lib/auth/session"
import { LANGUAGE_SCRIPT, resolveLanguage } from "@/lib/i18n/language"
import { cn } from "@/lib/utils"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

/**
 * Default <title>/description. Static (English) because the prerendered 404 page
 * uses it too; pages add their own localized title via pageMetadata().
 */
export const metadata: Metadata = {
  title: { default: en.title, template: `%s · ${en.title}` },
  description: en.description,
}

async function RequestProviders({ children }: { children: React.ReactNode }) {
  const [session, locale] = await Promise.all([getSession(), getLocale()])

  return (
    <NextIntlClientProvider>
      <AppProviders session={session} language={resolveLanguage(locale)}>
        {children}
      </AppProviders>
    </NextIntlClientProvider>
  )
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <head>
        {/* Sets lang/dir from the language cookie before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_SCRIPT }} />
      </head>
      <body className="bg-background text-foreground">
        <ThemeProvider>
          <Suspense fallback={<AppSplash />}>
            <RequestProviders>{children}</RequestProviders>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  )
}
