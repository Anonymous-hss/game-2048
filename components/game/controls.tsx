"use client"

import { Button } from "@/components/ui/button"
import { useKeyboard } from "@/hooks/use-keyboard"
import type { Direction } from "@/lib/game/types"

export function Controls({ onMove, onRestart }: { onMove: (d: Direction) => void; onRestart: () => void }) {
  useKeyboard({
    onUp: () => onMove("up"),
    onDown: () => onMove("down"),
    onLeft: () => onMove("left"),
    onRight: () => onMove("right"),
    onRestart,
  })

  return (
    <div className="grid grid-cols-3 gap-2 w-full max-w-xs" aria-label="On-screen controls">
      <div />
      <Button variant="secondary" onClick={() => onMove("up")} aria-label="Move up">
        ↑
      </Button>
      <div />
      <Button variant="secondary" onClick={() => onMove("left")} aria-label="Move left">
        ←
      </Button>
      <Button variant="secondary" onClick={() => onMove("down")} aria-label="Move down">
        ↓
      </Button>
      <Button variant="secondary" onClick={() => onMove("right")} aria-label="Move right">
        →
      </Button>
      <div className="col-span-3">
        <Button className="w-full" onClick={onRestart} aria-label="Restart game">
          Restart
        </Button>
      </div>
    </div>
  )
}
