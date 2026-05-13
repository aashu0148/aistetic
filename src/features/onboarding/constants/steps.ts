import type { OnboardingStep } from "../types"

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 1,
    title: "List dozens of items in the time it used to take for one",
    body: "Photograph your items, upload once, and let AI handle the rest. This walkthrough shows you how — 5 quick steps.",
    ctaLabel: "Let's get started",
    placeholderVariant: "welcome",
    videoSrc: "/vid1.mp4",
  },
  {
    id: 2,
    title: "Generate a unique QR code for each item",
    body: "Think of each QR code as an invisible label for your item. When you photograph it alongside your product shots, the system knows exactly which photos belong to which listing - no manual sorting, ever.",
    steps: [
      "Open the QR Workflows tab and click + New Workflow",
      "Enter the number of items in this batch",
      "Click Generate QR Codes - your unique codes are ready instantly",
    ],
    actionPrompt: "Go ahead and create your first batch now.",
    ctaLabel: "I've created my QR codes",
    placeholderVariant: "create-qr",
    videoSrc: "/vid2.mp4",
  },
  {
    id: 3,
    title: "Get your QR codes physically ready before you shoot",
    body: "You need each QR code visible and on-hand during your photography session. Pick whichever method suits your setup:",
    steps: [
      "Print - download as a PDF and print as label sheets or sticky labels",
      "Display - open your codes on a laptop or tablet placed beside your items",
      "Each code shows a short reference number below it - that's your item's unique ID",
    ],
    actionPrompt: "Don't start shooting until your codes are in front of you.",
    ctaLabel: "My codes are ready",
    placeholderVariant: "print-codes",
    videoSrc: "/vid3.mp4",
  },
  {
    id: 4,
    title: "QR code first. Every item. Every time.",
    body: "The order of your shots is everything — it's how the system groups your photos automatically. Follow this sequence for every single item, without exception:",
    steps: [
      "Hold the QR code in frame and take one clear photo",
      "Photograph your item — as many angles and detail shots as you need",
      "Move to the next item and start again from step 1 — QR code first",
    ],
    actionPrompt: "Head to your setup and start shooting when your codes are ready.",
    ctaLabel: "I've taken my photos",
    placeholderVariant: "photograph",
    videoSrc: "/vid4.mp4",
    hasTipBox: true,
    tipBoxContent:
      "Never batch all your QR code photos first. The correct pattern is: QR → item shots → QR → item shots. One QR per item, always before the product photos.",
  },
  {
    id: 5,
    title: "Upload your entire session in one batch",
    body: "One upload processes your whole shoot. The system automatically scans every photo for QR codes and splits them into individual item listings — no manual grouping needed.",
    steps: [
      "Go to Marketplace → Upload → QR Batch Upload",
      "Select every photo from your session at once — include the QR shots too",
      "Review the summary screen and check the item count matches what you shot",
      "Click Upload to confirm and let AURA get to work",
    ],
    actionPrompt: "Select all your photos at once — don't upload in separate batches.",
    ctaLabel: "I've uploaded my items",
    placeholderVariant: "upload",
  },
  {
    id: 6,
    title: "You're all done, AURA is building your listings now",
    body: "AURA is building your listings automatically. Review and publish from Marketplace — most items are ready in minutes.",
    ctaLabel: "Go to Marketplace",
    secondaryLink: {
      label: "View this guide again",
      action: "restart",
    },
    placeholderVariant: "all-set",
    imageSrc: "/processing.png",
  },
]

export const TOTAL_STEPS = ONBOARDING_STEPS.length
