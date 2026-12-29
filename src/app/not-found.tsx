"use client"

/** 404 page for URLs that match no route. */

import { SearchXIcon } from "lucide-react"
import Link from "next/link"
import { useTranslations } from "next-intl"

import { EmptyState } from "@/components/page/states"

export default function NotFound() {
  const t = useTranslations("common")
  return (
    <main className="flex min-h-svh items-center justify-center">
      <EmptyState
        icon={SearchXIcon}
        title={t("notFoundTitle")}
        description={t("notFoundLead")}
        action={
          <Link
            href="/"
            className="inline-flex h-10 items-center border border-border px-4 text-sm font-semibold hover:bg-muted"
          >
            {t("goHome")}
          </Link>
        }
      />
    </main>
  )
}
