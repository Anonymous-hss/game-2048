"use client"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type HUDProps = {
  size: number
  score: number
  bestScore: number
  onRestart: () => void
  onSizeChange: (size: number) => void
}

export function HUD({ size, score, bestScore, onRestart, onSizeChange }: HUDProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Badge label="Score" value={score} />
        <Badge label="Best" value={bestScore} />
      </div>
      <div className="flex items-center gap-3">
        <SizeSelect value={size} onChange={onSizeChange} />
        <Button variant="secondary" onClick={onRestart} aria-label="Restart game" className="font-medium">
          Restart
        </Button>
      </div>
    </div>
  )
}

function Badge({ label, value }: { label: string; value: number }) {
  return (
    <Card className="px-3 py-2 rounded-lg bg-secondary text-secondary-foreground">
      <div className="text-xs opacity-80">{label}</div>
      <div className="text-lg font-semibold tabular-nums">{value}</div>
    </Card>
  )
}

function SizeSelect({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  // Simple custom select using native element for accessibility
  return (
    <label className="inline-flex items-center gap-2 text-sm">
      <span className="opacity-80">Size</span>
      <select
        className={cn("rounded-md border border-input bg-background text-foreground", "px-2 py-1")}
        aria-label="Board size"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {[3, 4, 5, 6, 7, 8].map((s) => (
          <option key={s} value={s}>
            {s}×{s}
          </option>
        ))}
      </select>
    </label>
  )
}
