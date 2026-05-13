"use client"

import { useEffect } from "react"

import { ONBOARDING_STEPS, TOTAL_STEPS } from "../constants/steps"
import { useOnboardingStore } from "../store/onboardingStore"
import type { OnboardingStep } from "../types"

export interface UseOnboardingReturn {
  isOpen: boolean
  currentStep: number
  direction: 1 | -1
  step: OnboardingStep
  totalSteps: number
  isFirst: boolean
  isLast: boolean
  open: () => void
  close: () => void
  goNext: () => void
  goPrev: () => void
  restart: () => void
  goToStep: (step: number) => void
}

export function useOnboarding(): UseOnboardingReturn {
  const isOpen = useOnboardingStore((s) => s.isOpen)
  const currentStep = useOnboardingStore((s) => s.currentStep)
  const direction = useOnboardingStore((s) => s.direction)
  const open = useOnboardingStore((s) => s.open)
  const close = useOnboardingStore((s) => s.close)
  const goNext = useOnboardingStore((s) => s.goNext)
  const goPrev = useOnboardingStore((s) => s.goPrev)
  const restart = useOnboardingStore((s) => s.restart)
  const goToStep = useOnboardingStore((s) => s.goToStep)

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (!isOpen) return
      // Don't interfere with typing in inputs
      const target = e.target as HTMLElement
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return
      }

      if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault()
        goNext()
      } else if (e.key === "ArrowLeft") {
        e.preventDefault()
        goPrev()
      } else if (e.key === "Escape") {
        e.preventDefault()
        close()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isOpen, goNext, goPrev, close])

  return {
    isOpen,
    currentStep,
    direction,
    step: ONBOARDING_STEPS[currentStep],
    totalSteps: TOTAL_STEPS,
    isFirst: currentStep === 0,
    isLast: currentStep === TOTAL_STEPS - 1,
    open,
    close,
    goNext,
    goPrev,
    restart,
    goToStep,
  }
}
