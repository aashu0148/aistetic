"use client"

import { motion } from "framer-motion"

import { Button } from "@/shared/components/ui/button"

import { StepPreview } from "../common/StepPreview"
import type { OnboardingStep } from "../../types"

interface AllSetScreenProps {
  step: OnboardingStep
  onPrimary: () => void
  onRestart: () => void
}

export function AllSetScreen({ step, onPrimary, onRestart }: AllSetScreenProps) {
  return (
    <>
      {/* Left: content */}
      <div className="flex flex-col justify-center gap-6 px-10 py-10 lg:w-[45%] bg-white">
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold leading-snug text-brand-contrast lg:text-3xl">
            {step.title}
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
        </div>

        <div className="flex flex-col gap-3">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={onPrimary}
              className="w-full bg-brand-primary text-white hover:bg-brand-primary/90 h-11 text-sm font-semibold border-none rounded-lg"
            >
              {step.ctaLabel}
            </Button>
          </motion.div>

          {step.secondaryLink && (
            <button
              onClick={onRestart}
              className="text-center text-xs text-muted-foreground underline-offset-2 hover:underline hover:text-foreground transition-colors cursor-pointer"
            >
              {step.secondaryLink.label}
            </button>
          )}
        </div>
      </div>

      <StepPreview step={step} />
    </>
  )
}
