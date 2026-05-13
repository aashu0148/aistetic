import { create } from "zustand"

import { TOTAL_STEPS } from "../constants/steps"
import type { OnboardingState } from "../types"

interface OnboardingStore extends OnboardingState {
  open: () => void
  close: () => void
  goNext: () => void
  goPrev: () => void
  restart: () => void
  goToStep: (step: number) => void
}

export const useOnboardingStore = create<OnboardingStore>((set, get) => ({
  isOpen: true,
  currentStep: 0,
  direction: 1,

  open: () => set({ isOpen: true }),

  close: () => set({ isOpen: false }),

  goNext: () => {
    const { currentStep } = get()
    if (currentStep < TOTAL_STEPS - 1) {
      set({ currentStep: currentStep + 1, direction: 1 })
    }
  },

  goPrev: () => {
    const { currentStep } = get()
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1, direction: -1 })
    }
  },

  restart: () => set({ currentStep: 0, isOpen: true, direction: 1 }),

  goToStep: (step: number) => {
    const { currentStep } = get()
    if (step >= 0 && step < TOTAL_STEPS) {
      set({ currentStep: step, direction: step > currentStep ? 1 : -1 })
    }
  },
}))
