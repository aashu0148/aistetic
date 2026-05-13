"use client"

import { motion } from "framer-motion"

import { Button } from "@/shared/components/ui/button"

import { StepPreview } from "../common/StepPreview"
import type { OnboardingStep } from "../../types"

interface CreateQRCodesScreenProps {
  step: OnboardingStep
  onPrimary: () => void
}

export function CreateQRCodesScreen({ step, onPrimary }: CreateQRCodesScreenProps) {
  return (
    <>
      {/* Left: content */}
      <div className="flex flex-1 flex-col justify-center gap-6 px-8 py-6 md:px-10 md:py-10 lg:w-[45%] bg-white overflow-y-auto">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold leading-snug text-brand-contrast lg:text-3xl">
            {step.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          {step.steps && (
            <ol className="flex flex-col gap-2.5">
              {step.steps.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-[11px] font-bold text-brand-primary mt-0.5">{i + 1}</span>
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
          )}
          {step.actionPrompt && (
            <p className="text-sm font-semibold text-brand-primary">{step.actionPrompt}</p>
          )}
        </div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Button
            onClick={onPrimary}
            className="w-full bg-brand-primary text-white hover:bg-brand-primary/90 h-11 text-sm font-semibold border-none rounded-lg"
          >
            {step.ctaLabel}
          </Button>
        </motion.div>
      </div>

      <StepPreview step={step} />
    </>
  )
}
