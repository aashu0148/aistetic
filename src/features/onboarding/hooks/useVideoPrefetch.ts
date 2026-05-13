"use client"

import { useEffect, useRef } from "react"

import { ONBOARDING_STEPS } from "../constants/steps"

/**
 * Buffers the next step's video using a hidden <video preload="auto"> element.
 * More reliable than <link rel="prefetch"> because it uses the same media pipeline
 * as the real player — so when the actual <video> requests the same URL, it's
 * already in the media cache regardless of browser.
 *
 * A single hidden element is reused across steps to avoid DOM leaks.
 */
export function useVideoPrefetch(currentStep: number) {
  const hiddenVideoRef = useRef<HTMLVideoElement | null>(null)

  // Create the hidden element once on mount, remove on unmount
  useEffect(() => {
    const video = document.createElement("video")
    video.muted = true
    video.playsInline = true
    video.setAttribute(
      "style",
      "position:fixed;width:0;height:0;opacity:0;pointer-events:none;top:-9999px",
    )
    document.body.appendChild(video)
    hiddenVideoRef.current = video

    return () => {
      document.body.removeChild(video)
      hiddenVideoRef.current = null
    }
  }, [])

  // Point the hidden element at the next step's video whenever the step changes
  useEffect(() => {
    const video = hiddenVideoRef.current
    if (!video) return

    const nextStep = ONBOARDING_STEPS[currentStep + 1]
    if (!nextStep?.videoSrc) return

    video.preload = "auto"
    video.src = nextStep.videoSrc
    video.load()
  }, [currentStep])
}
