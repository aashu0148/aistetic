export type PlaceholderVariant =
  | "welcome"
  | "create-qr"
  | "print-codes"
  | "photograph"
  | "upload"
  | "all-set"

export interface OnboardingStep {
  id: number
  title: string
  body: string
  actionPrompt?: string
  ctaLabel: string
  secondaryLink?: {
    label: string
    action: "restart" | "marketplace"
  }
  placeholderVariant: PlaceholderVariant
  videoSrc?: string
  imageSrc?: string
  steps?: string[]
  hasTipBox?: boolean
  tipBoxContent?: string
}

export interface OnboardingState {
  isOpen: boolean
  currentStep: number
  direction: 1 | -1
}
