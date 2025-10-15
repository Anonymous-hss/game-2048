"use client"

import { Tile } from "@/components/game/tile"
import type { Board as BoardType } from "@/lib/game/types"

export function Board({
  board,
  size,
  hasWon,
  gameOver,
}: { board: BoardType; size: number; hasWon: boolean; gameOver: boolean }) {
  return (
    <div
      className="relative"
      style={{
        width: "min(92vw, 520px)",
      }}
    >
      <div
        className="grid gap-2 bg-secondary p-2 rounded-xl"
        style={{
          gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
          aspectRatio: "1 / 1",
        }}
        role="grid"
        aria-label={`2048 board ${size} by ${size}`}
      >
        {board.flatMap((row, r) =>
          row.map((value, c) => (
            <div key={`${r}-${c}`} role="gridcell" aria-label={`cell ${r + 1}, ${c + 1}`}>
              <Tile value={value} />
            </div>
          )),
        )}
      </div>

      {(hasWon || gameOver) && (
        <div className="absolute inset-0 rounded-xl bg-background/70 backdrop-blur-sm flex items-center justify-center">
          <span className="px-4 py-2 rounded-lg bg-card text-card-foreground font-semibold">
            {hasWon ? "You reached 2048! 🎉" : "No more moves. Game Over."}
          </span>
        </div>
      )}
    </div>
  )
}
