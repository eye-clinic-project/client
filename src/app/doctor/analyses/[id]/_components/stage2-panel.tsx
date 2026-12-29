"use client"

/**
 * Stage 2 (five-level DR grade). When Stage 1 has completed the doctor picks one
 * of two ways: send the image to Stage 2, or skip it and write the report
 * (`onSkip` opens the review form). Shows progress while Stage 2 runs and the
 * grade with per-level probabilities after.
 */

import {
  FileTextIcon,
  LoaderCircleIcon,
  RotateCcwIcon,
  SendIcon,
} from "lucide-react"
import { useTranslations } from "next-intl"
import { toast } from "sonner"

import { Panel } from "@/components/page/panel"
import { Button } from "@/components/ui/button"
import { useErrorText } from "@/lib/i18n/use-error-text"
import { useAnalysisLabels, useFormat } from "@/lib/i18n/use-labels"
import { cn } from "@/lib/utils"
import { useRequestStage2Mutation } from "@/services/analysis.service"
import type { Analysis, DrLevel } from "@/types/api"

export function Stage2Panel({
  analysis,
  reviewOpen,
  onSkip,
}: {
  analysis: Analysis
  /** The review/report form is already showing, so "skip" is no longer offered. */
  reviewOpen: boolean
  onSkip: () => void
}) {
  const t = useTranslations("analyses.review")
  const labels = useAnalysisLabels()
  const format = useFormat()
  const errorText = useErrorText()
  const [requestStage2, { isLoading: sending }] = useRequestStage2Mutation()
  const { stage2 } = analysis

  const send = async () => {
    try {
      await requestStage2(analysis._id).unwrap()
      toast.success(t("stage2Queued"))
    } catch (caught) {
      toast.error(errorText(caught))
    }
  }

  // Stage 1 has to finish first.
  if (analysis.status !== "completed") {
    return (
      <Panel title={t("stage2")}>
        <p className="text-sm text-muted-foreground">
          {t("stage2AfterStage1")}
        </p>
      </Panel>
    )
  }

  if (stage2.status === "pending" || stage2.status === "processing") {
    return (
      <Panel title={t("stage2")}>
        <p
          role="status"
          className="flex items-center gap-2 text-sm text-muted-foreground"
        >
          <LoaderCircleIcon
            className="size-4 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
          {stage2.status === "pending"
            ? t("stage2Pending")
            : t("stage2Running")}
        </p>
      </Panel>
    )
  }

  const grade = stage2.predictedLevel
  if (grade !== null) {
    return (
      <Panel
        title={t("stage2")}
        action={
          stage2.confidence !== null && (
            <span className="text-xs text-subtle">
              {t("stage2Confidence", {
                value: format.percent(stage2.confidence),
              })}
            </span>
          )
        }
        bodyClassName="gap-4"
      >
        <div
          className={cn(
            "border-s-[3px] px-4 py-3.5",
            grade >= 2
              ? "border-danger bg-danger-soft"
              : grade === 1
                ? "border-warning bg-warning-soft"
                : "border-success bg-success-soft"
          )}
        >
          <span
            className={cn(
              "text-lg font-semibold",
              grade >= 2
                ? "text-danger"
                : grade === 1
                  ? "text-warning"
                  : "text-success"
            )}
          >
            {t("stage2Predicted", { label: labels.levelLong(grade) })}
          </span>
        </div>
        {stage2.probabilities.length > 0 && (
          <ul className="flex flex-col gap-2.5">
            {stage2.probabilities.map((probability, index) => {
              const level = index as DrLevel
              return (
                <li key={level} className="flex flex-col gap-1">
                  <span className="flex items-center justify-between gap-3 text-sm">
                    <span
                      className={
                        level === grade ? "font-semibold" : "font-medium"
                      }
                    >
                      {labels.levelLong(level)}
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
                      className={cn(
                        "absolute inset-y-0 start-0",
                        level === grade ? "bg-brand" : "bg-subtle/40"
                      )}
                      style={{ width: `${Math.min(100, probability * 100)}%` }}
                    />
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </Panel>
    )
  }

  // Not requested yet, or the last try failed.
  const failed = stage2.status === "failed"
  const hasDR = analysis.stage1.hasDR === true
  return (
    <Panel title={t("stage2")} bodyClassName="gap-4">
      {failed ? (
        <div
          role="alert"
          className="flex flex-col gap-1 border-s-[3px] border-danger bg-danger-soft px-4 py-3"
        >
          <span className="font-semibold text-danger">{t("stage2Failed")}</span>
          {stage2.error && <span className="text-sm">{stage2.error}</span>}
        </div>
      ) : (
        <p className="text-sm leading-relaxed text-muted-foreground">
          {hasDR ? t("stage2OfferDr") : t("stage2OfferNoDr")}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <Button
          disabled={sending}
          onClick={send}
          className="h-10 gap-2 rounded-none px-4"
        >
          {failed ? (
            <RotateCcwIcon className="size-4" aria-hidden="true" />
          ) : (
            <SendIcon className="size-4" aria-hidden="true" />
          )}
          {failed ? t("stage2Retry") : t("stage2Send")}
        </Button>
        {!reviewOpen && (
          <Button
            variant="outline"
            onClick={onSkip}
            className="h-10 gap-2 rounded-none px-4"
          >
            <FileTextIcon className="size-4" aria-hidden="true" />
            {t("stage2Skip")}
          </Button>
        )}
      </div>
    </Panel>
  )
}
