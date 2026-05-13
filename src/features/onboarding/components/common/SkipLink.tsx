"use client"

interface SkipLinkProps {
  onSkip: () => void
}

export function SkipLink({ onSkip }: SkipLinkProps) {
  return (
    <button
      onClick={onSkip}
      className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer underline-offset-2 hover:underline"
    >
      Skip walkthrough
    </button>
  )
}
