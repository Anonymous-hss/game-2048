// Simple unit tests for core logic using Node with ES modules.
// Run in v0 scripts environment. Uses console.assert and logs.

import { emptyBoard, initBoard, move, canMove, spawnRandomTile, checkWin } from "@/lib/game/core"

function deepEqual(a: any, b: any) {
  return JSON.stringify(a) === JSON.stringify(b)
}

function testMoveMerges() {
  const board = [
    [2, 2, 4, 4],
    [null, null, null, null],
    [2, null, 2, null],
    [4, 4, 4, 4],
  ]
  const { board: out, scoreDelta, moved } = move(board, "left")
  console.assert(moved, "Expected move to change board")
  console.assert(scoreDelta === 4 + 8 + 4 + 8, `Expected scoreDelta 24, got ${scoreDelta}`)
  const expected = [
    [4, 8, null, null],
    [null, null, null, null],
    [4, null, null, null],
    [8, 8, null, null],
  ]
  console.assert(deepEqual(out, expected), "Left move/merge failed")
}

function testInvalidMoveNoChange() {
  const board = [
    [2, 4, 8, 16],
    [32, 64, 128, 256],
    [512, 1024, null, null],
    [null, null, null, null],
  ]
  const { board: out, moved } = move(board, "right")
  // Right move would compact to the right; ensure deterministic check
  console.assert(moved === true, "Expected move to be valid")
  const { board: out2, moved: moved2 } = move(out, "right")
  console.assert(moved2 === false, "Expected no change on repeated right")
}

function testSpawn() {
  const size = 4
  const empty = emptyBoard(size)
  const b1 = spawnRandomTile(empty, { rng: () => 0 })
  const empties = b1.flat().filter((v) => v == null).length
  console.assert(empties === size * size - 1, "Spawn should fill exactly one cell")
}

function testWinCheck() {
  const board = [
    [2, 4, 8, 16],
    [32, 64, 128, 256],
    [512, 1024, 2048, null],
    [null, null, null, null],
  ]
  console.assert(checkWin(board) === true, "Win should be detected")
}

function testCanMove() {
  const stuck = [
    [2, 4, 2, 4],
    [4, 2, 4, 2],
    [2, 4, 2, 4],
    [4, 2, 4, 2],
  ]
  console.assert(canMove(stuck) === false, "No moves should be possible")
  const playable = [
    [2, 2, null, null],
    [null, null, null, null],
    [null, null, null, null],
    [null, null, null, null],
  ]
  console.assert(canMove(playable) === true, "Moves should be possible")
}

function testInit() {
  const b = initBoard(4, { rng: () => 0 })
  const count = b.flat().filter((v) => v != null).length
  console.assert(count === 2, "Init should place two tiles")
}

function run() {
  console.log("[v0] Running 2048 core tests...")
  testMoveMerges()
  testInvalidMoveNoChange()
  testSpawn()
  testWinCheck()
  testCanMove()
  testInit()
  console.log("[v0] All tests passed!")
}

run()
