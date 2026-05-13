import type { OnboardingStep } from "../types"

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: 1,
    title: "The fastest way to list a lot of items at once",
    body: "Introduce the FotoStock process. This short walkthrough takes about ten minutes to learn. Once done once, it becomes second nature. Follow each step in order.",
    ctaLabel: "Let's get started",
    placeholderVariant: "welcome",
    videoSrc: "/vid1.mp4",
  },
  {
    id: 2,
    title: "First, create a set of QR codes",
    body: "Before photographing, create a QR code for each item. Each code is unique — it's how the system knows which photos belong to which item. No manual sorting needed. Click + New Workflow, enter quantity, hit Generate QR Codes.",
    actionPrompt: "Go ahead and create your first batch now.",
    ctaLabel: "I've created my QR codes",
    placeholderVariant: "create-qr",
    videoSrc: "/vid2.mp4",
  },
  {
    id: 3,
    title: "Get your QR codes in front of you",
    body: "Download codes and either print as labels or display on a laptop/iPad next to your photography setup. Each code has a reference number beneath it — that's the item's unique ID.",
    actionPrompt: "Download your codes and get them ready.",
    ctaLabel: "My codes are ready",
    placeholderVariant: "print-codes",
    videoSrc: "/vid3.mp4",
  },
  {
    id: 4,
    title: "QR code first. Then your item. Every time.",
    body: "The order matters. Photograph the QR code first, then your product shots. Move to the next item: QR code first again. The system uses QR codes to group photos automatically.",
    actionPrompt: "Head to your photography setup and shoot your stock.",
    ctaLabel: "I've taken my photos",
    placeholderVariant: "photograph",
    videoSrc: "/vid4.mp4",
    hasTipBox: true,
    tipBoxContent:
      "Don't photograph all your QR codes first then all your items. The correct order is: QR → photos → QR → photos → QR → photos.",
  },
  {
    id: 5,
    title: "Select all your photos — the system does the rest",
    body: "Go to Marketplace → Upload → QR Batch Upload. Select every photo in one go. The system scans for QR codes and groups everything automatically. Review the summary before confirming. Hit Upload when happy.",
    actionPrompt: "Complete your first bulk upload now.",
    ctaLabel: "I've uploaded my items",
    placeholderVariant: "upload",
  },
  {
    id: 6,
    title: "Your items are processing — great work.",
    body: "AURA is now generating titles, descriptions, measurements, and pricing for each item. Head to Marketplace to review and approve before going live. Most items are ready within minutes.",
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
