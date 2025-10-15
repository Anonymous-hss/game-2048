export type Tile = number | null
export type Board = Tile[][]
export type Direction = "up" | "down" | "left" | "right"

export interface GameState {
  board: Board
  score: number
  bestScore: number
  gameOver: boolean
  hasWon: boolean
  size: number
}
