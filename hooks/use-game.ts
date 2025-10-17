"use client";

import { useCallback, useEffect, useMemo, useReducer } from "react";
import type { Board, Direction, GameState } from "@/lib/game/types";
import {
  canMove,
  checkWin,
  initBoard,
  move,
  spawnRandomTile,
} from "@/lib/game/core";

type Action =
  | { type: "INIT"; size: number; bestScore: number }
  | { type: "RESTART"; size?: number }
  | { type: "MOVE"; dir: Direction }
  | { type: "CONTINUE_AFTER_WIN" }
  | { type: "SET_SIZE"; size: number };

function reducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case "INIT": {
      const board = initBoard(action.size);
      return {
        board,
        score: 0,
        bestScore: action.bestScore,
        gameOver: false,
        hasWon: false,
        size: action.size,
      };
    }
    case "RESTART": {
      const newSize = action.size ?? state.size;
      const board = initBoard(newSize);
      return {
        ...state,
        board,
        score: 0,
        gameOver: false,
        hasWon: false,
        size: newSize,
      };
    }
    case "MOVE": {
      if (state.gameOver || state.hasWon) return state;
      const res = move(state.board, action.dir);
      if (!res.moved) return state;
      const nextBoard = spawnRandomTile(res.board);
      const nextScore = state.score + res.scoreDelta;
      const won = checkWin(nextBoard) || state.hasWon;
      const over = !canMove(nextBoard);
      return {
        ...state,
        board: nextBoard,
        score: nextScore,
        hasWon: won,
        gameOver: over,
      };
    }
    case "CONTINUE_AFTER_WIN": {
      if (!state.hasWon) return state;
      return { ...state, hasWon: false };
    }
    case "SET_SIZE": {
      // Reset game when size changes
      const size = action.size;
      const board = initBoard(size);
      return {
        ...state,
        size,
        board,
        score: 0,
        hasWon: false,
        gameOver: false,
      };
    }
    default:
      return state;
  }
}

export function useGame({ initialSize = 4 }: { initialSize?: number } = {}) {
  const bestKey = "2048-best-score";
  const initialBest = useMemo(() => {
    if (typeof window === "undefined") return 0;
    const raw = window.localStorage.getItem(bestKey);
    return raw ? Number(raw) || 0 : 0;
  }, []);

  const [state, dispatch] = useReducer(reducer, {
    board: [] as Board,
    score: 0,
    bestScore: initialBest,
    gameOver: false,
    hasWon: false,
    size: initialSize,
  });

  useEffect(() => {
    dispatch({ type: "INIT", size: initialSize, bestScore: initialBest });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialSize]);

  // Persist best score
  useEffect(() => {
    if (state.score > state.bestScore) {
      const nextBest = state.score;
      window.localStorage.setItem(bestKey, String(nextBest));
      // update state.bestScore without re-initializing game
    }
  }, [state.score, state.bestScore]);

  // Exposed actions
  const moveAction = useCallback(
    (dir: Direction) => dispatch({ type: "MOVE", dir }),
    []
  );
  const restart = useCallback(() => dispatch({ type: "RESTART" }), []);
  const continueAfterWin = useCallback(
    () => dispatch({ type: "CONTINUE_AFTER_WIN" }),
    []
  );
  const setSize = useCallback(
    (size: number) => dispatch({ type: "SET_SIZE", size }),
    []
  );

  // Keep best score in state if improved
  const augmentedState = useMemo<GameState>(() => {
    const best = Math.max(state.bestScore, state.score);
    return { ...state, bestScore: best };
  }, [state]);

  return {
    state: augmentedState,
    move: moveAction,
    restart,
    continueAfterWin,
    setSize,
  };
}
