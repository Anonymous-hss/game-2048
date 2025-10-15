// Core pure game logic for 2048 with immutable operations.

import type { Board, Direction, Tile } from "./types"

// Utility: create an empty board
export function emptyBoard(size: number): Board {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => null))
}

// Utility: clone board
export function cloneBoard(board: Board): Board {
  return board.map((row) => row.slice())
}

// Utility: transpose board (immutable)
function transpose(board: Board): Board {
  const size = board.length
  const t: Board = emptyBoard(size)
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      t[c][r] = board[r][c]
    }
  }
  return t
}

// Utility: reverse rows (immutable)
function reverseRows(board: Board): Board {
  return board.map((row) => row.slice().reverse())
}

function getEmptyCells(board: Board): Array<{ r: number; c: number }> {
  const out: Array<{ r: number; c: number }> = []
  for (let r = 0; r < board.length; r++) {
    for (let c = 0; c < board.length; c++) {
      if (board[r][c] == null) out.push({ r, c })
    }
  }
  return out
}

export type RNG = () => number

export interface SpawnOptions {
  rng?: RNG
  probTwo?: number // probability for spawning 2 (default 0.9)
}

export function spawnRandomTile(board: Board, opts: SpawnOptions = {}): Board {
  const { rng = Math.random, probTwo = 0.9 } = opts
  const empties = getEmptyCells(board)
  if (empties.length === 0) return board
  const { r, c } = empties[Math.floor((rng() ?? Math.random()) * empties.length)]
  const val = (rng() ?? Math.random()) < probTwo ? 2 : 4
  const next = cloneBoard(board)
  next[r][c] = val
  return next
}

export function initBoard(size: number, opts: SpawnOptions = {}): Board {
  let b = emptyBoard(size)
  b = spawnRandomTile(b, opts)
  b = spawnRandomTile(b, opts)
  return b
}

// Move helpers (left)
function compactNonNulls(row: Tile[]): number[] {
  return row.filter((x): x is number => x != null)
}

function mergeLeftOnce(nums: number[]): { nums: number[]; scoreDelta: number } {
  const out: number[] = []
  let scoreDelta = 0
  let i = 0
  while (i < nums.length) {
    if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
      const merged = nums[i] + nums[i + 1]
      out.push(merged)
      scoreDelta += merged
      i += 2
    } else {
      out.push(nums[i])
      i += 1
    }
  }
  return { nums: out, scoreDelta }
}

function padWithNullsLeft(nums: number[], size: number): Tile[] {
  const row: Tile[] = nums.slice(0, size)
  while (row.length < size) row.push(null)
  return row
}

function moveLeft(board: Board): { board: Board; scoreDelta: number; moved: boolean } {
  let changed = false
  let total = 0
  const next: Board = board.map((row) => {
    const before = row.slice()
    const compact = compactNonNulls(before)
    const { nums, scoreDelta } = mergeLeftOnce(compact)
    total += scoreDelta
    const after = padWithNullsLeft(nums, row.length)
    if (!changed && !rowsEqual(before, after)) changed = true
    return after
  })
  return { board: next, scoreDelta: total, moved: changed }
}

function rowsEqual(a: Tile[], b: Tile[]) {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false
  return true
}

export function move(board: Board, dir: Direction): { board: Board; scoreDelta: number; moved: boolean } {
  if (dir === "left") return moveLeft(board)
  if (dir === "right") {
    const { board: b, scoreDelta, moved } = moveLeft(reverseRows(board))
    return { board: reverseRows(b), scoreDelta, moved }
  }
  if (dir === "up") {
    const { board: b, scoreDelta, moved } = moveLeft(transpose(board))
    return { board: transpose(b), scoreDelta, moved }
  }
  // down
  const { board: b, scoreDelta, moved } = moveLeft(reverseRows(transpose(board)))
  return { board: transpose(reverseRows(b)), scoreDelta, moved }
}

export function checkWin(board: Board): boolean {
  for (const row of board) for (const t of row) if ((t ?? 0) >= 2048) return true
  return false
}

export function canMove(board: Board): boolean {
  // If any empty cell exists
  for (const row of board) for (const t of row) if (t == null) return true
  const size = board.length
  // Adjacent equals horizontally/vertically
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const v = board[r][c]
      if (r + 1 < size && v === board[r + 1][c]) return true
      if (c + 1 < size && v === board[r][c + 1]) return true
    }
  }
  return false
}
