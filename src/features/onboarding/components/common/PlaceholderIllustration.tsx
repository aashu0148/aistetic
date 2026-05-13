"use client"

import { useEffect, useRef } from "react"
import QRCode from "qrcode"
import { ArrowRight, CheckCircle2, Clock, Package, QrCode, Upload, Zap } from "lucide-react"

import type { PlaceholderVariant } from "../../types"

interface PlaceholderIllustrationProps {
  variant: PlaceholderVariant
}

export function PlaceholderIllustration({ variant }: PlaceholderIllustrationProps) {
  return (
    <div className="flex h-full w-full items-center justify-center p-4">
      {variant === "welcome" && <WelcomeMockup />}
      {variant === "create-qr" && <CreateQRMockup />}
      {variant === "print-codes" && <PrintCodesMockup />}
      {variant === "photograph" && <PhotographMockup />}
      {variant === "upload" && <UploadMockup />}
      {variant === "all-set" && <AllSetMockup />}
    </div>
  )
}

function MockupShell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`w-full max-w-lg rounded-xl border border-border/60 bg-white shadow-sm overflow-hidden ${className}`}
    >
      {children}
    </div>
  )
}

function MockupTitleBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-border/40 bg-brand-surface px-4 py-3">
      <div className="size-2.5 rounded-full bg-red-300" />
      <div className="size-2.5 rounded-full bg-yellow-300" />
      <div className="size-2.5 rounded-full bg-green-300" />
      <span className="ml-2 text-[10px] font-medium text-muted-foreground">{title}</span>
    </div>
  )
}

/* ── Screen 1: Empty QR Workflow table ─────────────────────────────────────── */
function WelcomeMockup() {
  return (
    <MockupShell>
      <MockupTitleBar title="QR Workflows" />
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-foreground">All Workflows</span>
          <div className="rounded bg-brand-primary px-2 py-0.5 text-[9px] font-semibold text-white">
            + New Workflow
          </div>
        </div>
        {/* Table header */}
        <div className="mb-1 grid grid-cols-4 gap-2 border-b border-border/40 pb-1.5">
          {["Workflow", "Created", "QR Codes", "Status"].map((h) => (
            <span key={h} className="text-[8px] font-semibold uppercase tracking-wide text-muted-foreground">
              {h}
            </span>
          ))}
        </div>
        {/* Empty state */}
        <div className="flex flex-col items-center justify-center py-8 gap-2">
          <div className="rounded-full bg-brand-surface p-3">
            <QrCode className="size-5 text-brand-primary" />
          </div>
          <p className="text-[9px] text-muted-foreground text-center">
            No workflows yet.
            <br />
            Create your first to get started.
          </p>
        </div>
      </div>
    </MockupShell>
  )
}

/* ── Screen 2: Generate QR Codes modal ─────────────────────────────────────── */
function CreateQRMockup() {
  return (
    <div className="relative w-full max-w-sm">
      {/* Background card */}
      <MockupShell className="opacity-40">
        <MockupTitleBar title="QR Workflows" />
        <div className="p-4">
          <div className="grid grid-cols-4 gap-2 border-b border-border/40 pb-1.5 mb-2">
            {["Workflow", "Created", "QR Codes", "Status"].map((h) => (
              <div key={h} className="h-1.5 rounded bg-muted" />
            ))}
          </div>
          {[60, 40, 80].map((w, i) => (
            <div key={i} className="grid grid-cols-4 gap-2 py-1.5 border-b border-border/20">
              {[w, 30, 20, 50].map((ww, j) => (
                <div key={j} className="h-1.5 rounded bg-muted" style={{ width: `${ww}%` }} />
              ))}
            </div>
          ))}
        </div>
      </MockupShell>

      {/* Modal overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[85%] rounded-xl border border-border bg-white shadow-xl p-4">
          <p className="text-[10px] font-bold text-brand-contrast mb-3">Generate QR Codes</p>

          {/* SKU Prefix field */}
          <div className="mb-2 relative">
            <label className="text-[8px] font-semibold text-muted-foreground uppercase tracking-wide">
              SKU Prefix
            </label>
            <div className="mt-0.5 rounded border border-brand-primary/60 bg-brand-surface px-2 py-1 text-[9px] text-foreground ring-1 ring-brand-primary/30">
              FOTO-
            </div>
            {/* Annotation */}
            <div className="absolute -right-1 top-4 flex items-center gap-1">
              <div className="h-px w-4 bg-brand-primary/40" />
              <span className="rounded bg-brand-primary/10 px-1 text-[7px] font-medium text-brand-primary">
                Item prefix
              </span>
            </div>
          </div>

          {/* Quantity field */}
          <div className="mb-3 relative">
            <label className="text-[8px] font-semibold text-muted-foreground uppercase tracking-wide">
              Quantity
            </label>
            <div className="mt-0.5 rounded border border-border bg-background px-2 py-1 text-[9px] text-foreground">
              25
            </div>
            <div className="absolute -right-1 top-4 flex items-center gap-1">
              <div className="h-px w-4 bg-brand-primary/40" />
              <span className="rounded bg-brand-primary/10 px-1 text-[7px] font-medium text-brand-primary">
                # of codes
              </span>
            </div>
          </div>

          {/* Preview line */}
          <div className="mb-3 rounded bg-brand-surface px-2 py-1.5">
            <span className="text-[7px] font-semibold text-muted-foreground uppercase tracking-wide">
              Preview
            </span>
            <p className="text-[8px] text-foreground mt-0.5">FOTO-001, FOTO-002 … FOTO-025</p>
          </div>

          <div className="rounded bg-brand-primary py-1 text-center text-[8px] font-semibold text-white">
            Generate QR Codes
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── QR code canvas tile ────────────────────────────────────────────────────── */
function QRCodeTile({ value, size = 40 }: { value: string; size?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!canvasRef.current) return
    QRCode.toCanvas(canvasRef.current, value, {
      width: size,
      margin: 1,
      color: { dark: "#25318D", light: "#F5F6FF" },
    })
  }, [value, size])

  return <canvas ref={canvasRef} width={size} height={size} className="rounded-sm" />
}

/* ── Screen 3: QR Codes tile grid ──────────────────────────────────────────── */
function PrintCodesMockup() {
  const codes = ["FOTO-001", "FOTO-002", "FOTO-003", "FOTO-004", "FOTO-005", "FOTO-006", "FOTO-007", "FOTO-008", "FOTO-009"]

  return (
    <MockupShell>
      <MockupTitleBar title="QR Codes — Batch #1" />
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[9px] font-semibold text-foreground">25 codes generated</span>
          <div className="flex items-center gap-1 rounded bg-brand-surface px-2 py-0.5 text-[8px] font-medium text-brand-primary border border-brand-primary/20">
            <Upload className="size-2.5" />
            Download
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {codes.map((code) => (
            <div
              key={code}
              className="flex flex-col items-center gap-1 rounded-lg border border-border/50 bg-brand-surface p-2"
            >
              <QRCodeTile value={code} size={40} />
              <span className="text-[6px] font-mono font-bold text-muted-foreground">{code}</span>
            </div>
          ))}
        </div>
      </div>
    </MockupShell>
  )
}

/* ── Screen 4: QR Batch Upload — instruction screen ────────────────────────── */
function PhotographMockup() {
  const steps = [
    { label: "Photograph QR code", done: true },
    { label: "Photograph item (all angles)", done: true },
    { label: "Move to next item", done: false },
    { label: "Repeat: QR → photos", done: false },
  ]

  return (
    <MockupShell>
      <MockupTitleBar title="QR Batch Upload" />
      <div className="p-4">
        <div className="mb-4 flex items-center gap-2">
          <div className="rounded-full bg-brand-primary/10 p-1.5">
            <QrCode className="size-3.5 text-brand-primary" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-brand-contrast">Shooting order matters</p>
            <p className="text-[8px] text-muted-foreground">Follow this sequence for every item</p>
          </div>
        </div>

        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <div
                className={`flex size-5 shrink-0 items-center justify-center rounded-full text-[8px] font-bold ${
                  step.done
                    ? "bg-brand-primary text-white"
                    : "border border-border/60 bg-brand-surface text-muted-foreground"
                }`}
              >
                {step.done ? "✓" : i + 1}
              </div>
              <span className={`text-[9px] ${step.done ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-lg bg-brand-surface border border-brand-primary/20 p-2.5">
          <p className="text-[8px] font-semibold text-brand-primary mb-1">Pattern</p>
          <div className="flex items-center gap-1 flex-wrap">
            {["QR", "📷", "📷", "→", "QR", "📷", "📷", "→", "QR", "📷"].map((s, i) => (
              <span key={i} className="text-[9px]">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </MockupShell>
  )
}

/* ── Screen 5: Detection Summary ───────────────────────────────────────────── */
function UploadMockup() {
  const items = [
    { id: "FOTO-001", photos: 4, status: "ready" },
    { id: "FOTO-002", photos: 6, status: "ready" },
    { id: "FOTO-003", photos: 3, status: "ready" },
    { id: "FOTO-004", photos: 5, status: "ready" },
    { id: "FOTO-005", photos: 2, status: "review" },
  ]

  return (
    <MockupShell>
      <MockupTitleBar title="Detection Summary" />
      <div className="p-4">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-brand-contrast">24 items detected</p>
            <p className="text-[8px] text-muted-foreground">from 127 photos</p>
          </div>
          <div className="rounded-full bg-green-50 px-2 py-0.5 text-[8px] font-semibold text-green-600 border border-green-200">
            Ready
          </div>
        </div>

        <div className="space-y-1.5 mb-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-lg bg-brand-surface px-2.5 py-1.5">
              <div className="flex items-center gap-2">
                <Package className="size-3 text-brand-primary" />
                <span className="text-[9px] font-mono font-semibold text-foreground">{item.id}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-muted-foreground">{item.photos} photos</span>
                <div
                  className={`size-1.5 rounded-full ${
                    item.status === "ready" ? "bg-green-400" : "bg-yellow-400"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="rounded bg-brand-primary py-1.5 text-center text-[9px] font-semibold text-white">
          Confirm & Upload
        </div>
      </div>
    </MockupShell>
  )
}

/* ── Screen 6: 4-stage pipeline ────────────────────────────────────────────── */
function AllSetMockup() {
  const stages = [
    { label: "SETUP", icon: Zap, done: true },
    { label: "PHOTO", icon: QrCode, done: true },
    { label: "PROCESS", icon: Clock, done: false, active: true },
    { label: "PUBLISH", icon: CheckCircle2, done: false },
  ]

  return (
    <MockupShell>
      <MockupTitleBar title="Workflow Overview" />
      <div className="p-6">
        <p className="mb-6 text-center text-[9px] font-semibold text-muted-foreground uppercase tracking-widest">
          Processing pipeline
        </p>

        <div className="flex items-center justify-between">
          {stages.map((stage, i) => {
            const Icon = stage.icon
            return (
              <div key={stage.label} className="flex items-center">
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={`flex size-10 items-center justify-center rounded-full border-2 transition-colors ${
                      stage.done
                        ? "border-brand-primary bg-brand-primary"
                        : stage.active
                          ? "border-brand-primary bg-white"
                          : "border-border/40 bg-brand-surface"
                    }`}
                  >
                    <Icon
                      className={`size-4 ${
                        stage.done
                          ? "text-white"
                          : stage.active
                            ? "text-brand-primary"
                            : "text-muted-foreground"
                      }`}
                    />
                  </div>
                  <span
                    className={`text-[7px] font-bold tracking-widest ${
                      stage.done || stage.active ? "text-brand-contrast" : "text-muted-foreground"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>

                {i < stages.length - 1 && (
                  <div className="mx-1 mb-4 flex items-center">
                    <div
                      className={`h-px w-8 ${stage.done ? "bg-brand-primary" : "bg-border/40"}`}
                    />
                    <ArrowRight
                      className={`-ml-1 size-3 ${stage.done ? "text-brand-primary" : "text-border"}`}
                    />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 rounded-lg bg-brand-surface border border-brand-primary/20 p-3 text-center">
          <p className="text-[9px] font-semibold text-brand-primary">AURA is generating listings…</p>
          <div className="mt-1.5 h-1 rounded-full bg-border/30 overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-brand-primary animate-pulse" />
          </div>
        </div>
      </div>
    </MockupShell>
  )
}
