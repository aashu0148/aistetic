"use client"

import { motion } from "framer-motion"

interface StepIndicatorProps {
  currentStep: number
  totalSteps: number
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  const progress = ((currentStep + 1) / totalSteps) * 100

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-semibold tracking-widest uppercase text-brand-primary">
        Step {currentStep + 1} of {totalSteps}
      </span>
      <div className="h-1 w-32 rounded-full bg-brand-surface overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-brand-primary"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
        />
      </div>
    </div>
  )
}
