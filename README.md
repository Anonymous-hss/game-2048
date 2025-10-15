# 2048 Game (Next.js + React + TypeScript)

A clean, accessible implementation of 2048 using immutable, pure game logic and a modern React UI. Works great in the v0 preview and also supports local Next.js development.

## Quick Start (v0.app)

- Open the preview to play immediately.
- Change board size from the “Size” selector in the HUD or via URL: `?size=3..8` (default `4`).
- Keyboard: Arrow keys to move, R to restart.
- On-screen controls are available on mobile.
- Best score is saved automatically (localStorage key: `v0-2048-best-score`).
- Win and Game Over states show an accessible modal with Continue/Restart options.

## Local Development (optional)

Requirements: Node 18+, pnpm or npm.

- Install: `pnpm install` or `npm install`
- Dev: `pnpm dev` or `npm run dev`
- Build: `pnpm build` or `npm run build`
- Start: `pnpm start` or `npm start`

Note: The v0 preview does not require these steps. Use them only if running locally.

## How to Play

- Combine tiles with the same number to add them together.
- Reach the 2048 tile to win.
- Controls:
  - Arrow keys: Up/Down/Left/Right to move
  - R: Restart
  - On-screen buttons: Tap arrows and Restart
- Adjust board size (3–8) using the HUD selector or by adding `?size=5` to the URL.

## Features

- Pure, immutable game logic (no in-place mutations)
- Configurable board size (3–8)
- Score and best score display with persistence
- Win detection (>= 2048) and game-over detection
- Keyboard + on-screen controls
- Accessible UI using proper roles and labels

## Project Structure

- `app/page.tsx` – Main page wiring HUD, Board, Controls, and modal
- `hooks/use-game.ts` – Reducer-based game state, actions, best score persistence
- `hooks/use-keyboard.ts` – Keyboard event handling (arrows + R)
- `lib/game/types.ts` – Core types (Board, Direction, GameState)
- `lib/game/core.ts` – Pure 2048 logic (see below)
- `components/game/hud.tsx` – Score, best score, size selector, restart
- `components/game/board.tsx` – Grid renderer with accessible roles
- `components/game/tile.tsx` – Individual tile rendering
- `components/game/controls.tsx` – On-screen controls + restart
- `components/game/modal.tsx` – Win/Game Over modal
- `scripts/game-tests.ts` – Quick unit tests for the core logic

## Core Logic (Immutable)

All operations return new board instances.

- `emptyBoard(size)` – Create an empty board
- `cloneBoard(board)` – Safe cloning utility
- `initBoard(size, opts?)` – Start a new game with two tiles spawned
- `spawnRandomTile(board, opts?)` – Spawn a 2 (90%) or 4 (10%), supports custom RNG for tests
- `move(board, dir)` – Apply a move (`"up" | "down" | "left" | "right"`)
  - Returns `{ board, scoreDelta, moved }`
  - Handles compaction and single-merge-per-pair as in classic 2048
- `checkWin(board)` – True if a tile >= 2048 exists
- `canMove(board)` – True if any move is possible (empty cells or adjacent equal tiles)

Merging behavior:

- Example left-merge of `[2, 2, 4, 4]` => `[4, 8, null, null]` with `scoreDelta = 12`.

## State Management

- `useGame` exposes:
  - `state`: `{ board, score, bestScore, size, hasWon, gameOver }`
  - Actions: `move(dir)`, `restart()`, `continueAfterWin()`, `setSize(n)`
- Best score is persisted in `localStorage` and mirrored into state.

## Accessibility

- Board uses `role="grid"` with `role="gridcell"` per tile.
- Modal uses `role="dialog"` with `aria-modal="true"`.
- Buttons include `aria-label`s for clarity on screen readers.

## Styling

- Tailwind CSS v4 with design tokens (no hard-coded color literals).
- Responsive layout with Flex/Grid and semantic spacing.
- No gradients; uses a minimal 3–5 color palette via tokens.

## Running Tests

- In v0: open `scripts/game-tests.ts` and run the script to validate core logic (merging, spawns, win, canMove, init).
- The script logs `[v0] All tests passed!` on success.

## Known Behaviors

- Win is detected at the moment a tile >= 2048 exists (classic rule).
- After a valid move, one random tile is spawned. If no moves remain, the game ends.

## License

MIT (or adapt as needed).
