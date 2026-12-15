"use client"

import { useTranslations } from "next-intl"

import { Panel } from "@/components/page/panel"
import { useAnalysisLabels, useFormat } from "@/lib/i18n/use-labels"
import type { Analysis } from "@/types/api"

/** Stage-2 DR grade, or why there is none (not requested, no DR found, still running, model unavailable). */
export function Stage2Panel({ analysis }: { analysis: Analysis }) {
  const t = useTranslations("analyses.review")
  const labels = useAnalysisLabels()
  const format = useFormat()
  const { stage2 } = analysis
  const mode = analysis.mode ?? "full"

  let message: string
  if (analysis.status === "pending" || analysis.status === "processing")
    message = t("inProgress")
  else if (analysis.status === "failed") message = t("failed")
  else if (stage2.available && stage2.predictedLevel !== null)
    message = t("stage2Predicted", {
      label: labels.levelLong(stage2.predictedLevel),
    })
  else if (mode === "stage1") message = t("stage2NotRequested")
  else if (analysis.stage1.hasDR === false) message = t("stage2NoDr")
  else message = t("stage2Missing")

  const grade = stage2.available ? stage2.predictedLevel : null

  return (
    <Panel title={t("stage2")} bodyClassName="gap-4">
      <p className="text-sm leading-relaxed text-muted-foreground">{message}</p>
      {grade !== null && stage2.probabilities.length > 0 && (
        <ul className="flex flex-col gap-2.5">
          {stage2.probabilities.map((probability, level) => (
            <li key={level} className="flex flex-col gap-1">
              <span className="flex items-center justify-between gap-3 text-sm">
                <span
                  className={level === grade ? "font-semibold" : "font-medium"}
                >
                  {labels.levelLong(level as typeof grade)}
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {format.percent(probability)}
                </span>
              </span>
              <span
                className="relative block h-1.5 bg-muted"
                aria-hidden="true"
              >
                <span
                  className={
                    level === grade
                      ? "absolute inset-y-0 start-0 bg-brand"
                      : "absolute inset-y-0 start-0 bg-subtle/40"
                  }
                  style={{ width: `${Math.min(100, probability * 100)}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  )
}
