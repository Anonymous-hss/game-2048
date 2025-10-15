"use client"

import { Button } from "@/components/ui/button"

export function GameModal({
  hasWon,
  gameOver,
  onContinue,
  onRestart,
}: {
  hasWon: boolean
  gameOver: boolean
  onContinue: () => void
  onRestart: () => void
}) {
  if (!hasWon && !gameOver) return null
  return (
    <div
      className="fixed inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={hasWon ? "Win dialog" : "Game over dialog"}
    >
      <div className="bg-card text-card-foreground rounded-xl p-6 w-full max-w-sm shadow">
        <h2 className="text-xl font-semibold mb-2">{hasWon ? "You won!" : "Game Over"}</h2>
        <p className="text-sm text-muted-foreground mb-4">
          {hasWon ? "You reached the 2048 tile. Continue or restart?" : "No more legal moves. Try again!"}
        </p>
        <div className="flex items-center gap-2 justify-end">
          {hasWon && (
            <Button variant="secondary" onClick={onContinue} aria-label="Continue game">
              Continue
            </Button>
          )}
          <Button onClick={onRestart} aria-label="Restart game">
            Restart
          </Button>
        </div>
      </div>
    </div>
  )
}
