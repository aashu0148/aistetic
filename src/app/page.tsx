"use client"

import { OnboardingModal } from "@/features/onboarding/components/entry/OnboardingModal"
import { useOnboarding } from "@/features/onboarding/hooks/useOnboarding"

export default function Page() {
  const { isOpen, open, close } = useOnboarding()

  return (
    <div className="relative flex min-h-svh flex-col bg-[#f0f2f5]">
      {/* Dashboard shell — simulates the app behind the modal */}
      <header className="border-b border-gray-200 bg-white px-8 py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="size-7 rounded-lg bg-brand-logo" />
              <span className="text-sm font-bold text-brand-contrast">FotoStock</span>
            </div>
            <span className="text-xs text-gray-400">/ Marketplace</span>
          </div>

          <button
            onClick={() => (isOpen ? close() : open())}
            className="rounded-lg bg-brand-logo px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-80"
          >
            {isOpen ? "Close Onboarding" : "Open Onboarding"}
          </button>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center p-8">
        <div className="select-none text-center text-gray-300">
          <p className="text-sm">Dashboard content loads here</p>
        </div>
      </main>

      {/* Onboarding modal — controlled from page via store */}
      <OnboardingModal open={isOpen} onOpenChange={(v) => (v ? open() : close())} />
    </div>
  )
}
