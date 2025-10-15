"use client"

import { useEffect } from "react"

export function useKeyboard(handlers: {
  onUp: () => void
  onDown: () => void
  onLeft: () => void
  onRight: () => void
  onRestart?: () => void
}) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case "ArrowUp":
          e.preventDefault()
          handlers.onUp()
          break
        case "ArrowDown":
          e.preventDefault()
          handlers.onDown()
          break
        case "ArrowLeft":
          e.preventDefault()
          handlers.onLeft()
          break
        case "ArrowRight":
          e.preventDefault()
          handlers.onRight()
          break
        case "r":
        case "R":
          handlers.onRestart?.()
          break
      }
    }
    window.addEventListener("keydown", onKeyDown, { passive: false })
    return () => window.removeEventListener("keydown", onKeyDown)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [handlers.onUp, handlers.onDown, handlers.onLeft, handlers.onRight, handlers.onRestart])
}
