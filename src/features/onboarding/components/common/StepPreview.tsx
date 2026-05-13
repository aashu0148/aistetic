"use client"

import Image from "next/image"

import { PlaceholderIllustration } from "./PlaceholderIllustration"
import type { OnboardingStep } from "../../types"

interface StepPreviewProps {
  step: OnboardingStep
}

export function StepPreview({ step }: StepPreviewProps) {
  if (step.videoSrc) {
    return (
      <div className="flex flex-1 items-center justify-center bg-brand-surface p-1">
        <div className="w-full max-w-xl rounded-xl overflow-hidden shadow-sm aspect-video">
          <video
            key={step.videoSrc}
            src={step.videoSrc}
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    )
  }

  if (step.imageSrc) {
    return (
      <div className="flex flex-1 items-center justify-center bg-brand-surface p-6">
        <div className="relative w-full max-w-xl rounded-xl overflow-hidden shadow-sm">
          <Image
            src={step.imageSrc}
            alt=""
            width={1200}
            height={900}
            className="w-full h-auto object-contain"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-1 items-center justify-center bg-brand-surface">
      <PlaceholderIllustration variant={step.placeholderVariant} />
    </div>
  )
}
