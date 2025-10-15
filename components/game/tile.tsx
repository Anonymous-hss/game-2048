"use client"

import { cn } from "@/lib/utils"

export function Tile({ value }: { value: number | null }) {
  const classes = tileClass(value ?? 0)
  return (
    <div
      className={cn(
        "w-full h-full rounded-lg flex items-center justify-center select-none",
        "transition-colors",
        classes.bg,
        classes.text,
      )}
      aria-hidden={value == null}
    >
      <span className={cn("font-semibold text-balance", classes.size)}>{value ?? ""}</span>
    </div>
  )
}

function tileClass(v: number) {
  // All colors use design tokens via Tailwind variables to meet the color system requirement.
  if (v === 0) return { bg: "bg-muted", text: "text-muted-foreground", size: "text-lg" }
  const map: Record<number, { bg: string; text: string; size: string }> = {
    2: { bg: "bg-card", text: "text-foreground", size: "text-xl" },
    4: { bg: "bg-accent", text: "text-accent-foreground", size: "text-xl" },
    8: { bg: "bg-primary/90", text: "text-primary-foreground", size: "text-2xl" },
    16: { bg: "bg-primary", text: "text-primary-foreground", size: "text-2xl" },
    32: { bg: "bg-primary", text: "text-primary-foreground", size: "text-2xl" },
    64: { bg: "bg-primary", text: "text-primary-foreground", size: "text-2xl" },
    128: { bg: "bg-primary", text: "text-primary-foreground", size: "text-3xl" },
    256: { bg: "bg-primary", text: "text-primary-foreground", size: "text-3xl" },
    512: { bg: "bg-primary", text: "text-primary-foreground", size: "text-3xl" },
    1024: { bg: "bg-primary", text: "text-primary-foreground", size: "text-4xl" },
    2048: { bg: "bg-primary", text: "text-primary-foreground", size: "text-4xl" },
  }
  return map[v] ?? { bg: "bg-primary", text: "text-primary-foreground", size: "text-3xl" }
}
