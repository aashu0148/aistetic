"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, X } from "lucide-react"

import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/shared/components/ui/dialog"

import { useOnboarding } from "../../hooks/useOnboarding"
import { useVideoPrefetch } from "../../hooks/useVideoPrefetch"
import { StepIndicator } from "../common/StepIndicator"
import { SkipLink } from "../common/SkipLink"
import { WelcomeScreen } from "../views/WelcomeScreen"
import { CreateQRCodesScreen } from "../views/CreateQRCodesScreen"
import { PrintCodesScreen } from "../views/PrintCodesScreen"
import { PhotographItemsScreen } from "../views/PhotographItemsScreen"
import { UploadScreen } from "../views/UploadScreen"
import { AllSetScreen } from "../views/AllSetScreen"

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
  }),
}

const transition = {
  duration: 0.25,
  ease: [0.25, 0.1, 0.25, 1] as const,
}

interface OnboardingModalProps {
  /** Override the open state from outside. Falls back to internal store state. */
  open?: boolean
  /** Called when the modal requests a state change (open/close) from outside. */
  onOpenChange?: (open: boolean) => void
}

export function OnboardingModal({ open: openProp, onOpenChange }: OnboardingModalProps = {}) {
  const {
    isOpen: storeIsOpen,
    currentStep,
    direction,
    step,
    totalSteps,
    isFirst,
    isLast,
    close: storeClose,
    goNext,
    goPrev,
    restart,
  } = useOnboarding()

  useVideoPrefetch(currentStep)

  const isControlled = openProp !== undefined
  const isOpen = isControlled ? openProp : storeIsOpen

  function close() {
    storeClose()
    onOpenChange?.(false)
  }

  const onPrimary = isLast ? close : goNext

  function renderView() {
    switch (currentStep) {
      case 0:
        return <WelcomeScreen step={step} onPrimary={onPrimary} />
      case 1:
        return <CreateQRCodesScreen step={step} onPrimary={onPrimary} />
      case 2:
        return <PrintCodesScreen step={step} onPrimary={onPrimary} />
      case 3:
        return <PhotographItemsScreen step={step} onPrimary={onPrimary} />
      case 4:
        return <UploadScreen step={step} onPrimary={onPrimary} />
      case 5:
        return <AllSetScreen step={step} onPrimary={onPrimary} onRestart={restart} />
      default:
        return null
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent
        className="flex flex-col p-0 gap-0 w-[92vw] max-w-6xl h-[88vh] max-h-[720px] rounded-2xl overflow-hidden border-0 shadow-none outline-none bg-white"
        overlayProps={{ className: "bg-black/40 backdrop-blur-sm" }}
        // Suppress Radix's built-in close button — we render our own
        onInteractOutside={(e) => e.preventDefault()}
      >
        {/* Accessible title (visually hidden by Radix) */}
        <DialogTitle className="sr-only">FotoStock Bulk Upload Onboarding</DialogTitle>

        {/* ── Persistent top bar ─────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-10 pt-5 pb-4 shrink-0 bg-white">
          <StepIndicator currentStep={currentStep} totalSteps={totalSteps} />
          <button
            onClick={close}
            aria-label="Close walkthrough"
            className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* ── Animated step area ─────────────────────────────────────────── */}
        <div className="relative flex flex-1 overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={transition}
              className="flex flex-col-reverse md:flex-row w-full h-full"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Persistent footer ──────────────────────────────────────────── */}
        <div className="flex items-center justify-between px-10 py-4 shrink-0 bg-white border-t border-border/30">
          {!isFirst ? (
            <button
              onClick={goPrev}
              aria-label="Go back"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-3.5" />
              Back
            </button>
          ) : (
            <span />
          )}
          {!isLast && <SkipLink onSkip={close} />}
        </div>
      </DialogContent>
    </Dialog>
  )
}
