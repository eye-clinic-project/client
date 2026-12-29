/**
 * Brand panel beside the sign-in forms (hidden on small screens).
 *
 * Its output depends only on the language, so it is cached with "use cache": one
 * entry per language, shared by all visitors until the next deploy. A cached
 * component can't read cookies, so the language comes in as a prop.
 */

import { CalendarDaysIcon, FileCheck2Icon, ScanEyeIcon } from "lucide-react"
import { cacheLife } from "next/cache"
import { createTranslator } from "next-intl"

import { Logo } from "@/components/brand/logo"
import type { Language } from "@/types/api"

const PANEL_CLASS =
  "flex min-w-0 flex-[1_1_520px] flex-col justify-between gap-12 bg-brand-panel px-6 py-10 text-white max-md:hidden sm:px-16 sm:py-14"

export async function AuthPanel({ language }: { language: Language }) {
  "use cache"
  cacheLife("max")

  const { default: messages } = await import(
    `@/i18n/messages/${language}/index.ts`
  )
  const t = createTranslator({
    locale: language,
    messages: messages as typeof import("@/i18n/messages/en").default,
    namespace: "auth.panel",
  })

  const features = [
    { icon: ScanEyeIcon, text: t("featureDetection") },
    { icon: FileCheck2Icon, text: t("featureReports") },
    { icon: CalendarDaysIcon, text: t("featureCare") },
  ]

  return (
    <section className={PANEL_CLASS}>
      <Logo tone="light" />
      <div className="flex max-w-130 flex-col gap-5">
        <h1 className="text-[44px] leading-[1.15] font-semibold tracking-[-0.02em]">
          {t("headline")}
        </h1>
        <p className="text-[17px] leading-relaxed text-cyan-100">{t("lead")}</p>
        <ul className="mt-2 flex flex-col gap-3.5 text-[15px] text-cyan-50">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="inline-flex size-7 flex-none items-center justify-center bg-[rgba(127,209,232,0.16)]">
                <Icon className="size-4 text-brand-glow" aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-[13px] text-cyan-200">{t("disclaimer")}</p>
    </section>
  )
}

/** Same panel without text, shown until the language is known. */
export function AuthPanelFallback() {
  return (
    <section aria-hidden="true" className={PANEL_CLASS}>
      <Logo tone="light" />
    </section>
  )
}
