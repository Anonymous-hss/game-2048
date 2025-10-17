"use client";

import { useMemo, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { HUD } from "@/components/game/hud";
import { Board } from "@/components/game/board";
import { Controls } from "@/components/game/controls";
import { GameModal } from "@/components/game/modal";
import { AuthButton } from "@/components/auth/auth-button";
import { useGame } from "@/hooks/use-game";
import { useAuth } from "@/hooks/use-auth";

export default function Page() {
  const searchParams = useSearchParams();
  const initialSize = useMemo(() => {
    const s = Number(searchParams.get("size") || 4);
    return Number.isFinite(s) && s >= 3 && s <= 8 ? s : 4;
  }, [searchParams]);

  const { state, move, restart, continueAfterWin, setSize } = useGame({
    initialSize,
  });
  const { user } = useAuth();
  const [showScoreSavePrompt, setShowScoreSavePrompt] = useState(false);

  useEffect(() => {
    if ((state.gameOver || state.hasWon) && user && !showScoreSavePrompt) {
      setShowScoreSavePrompt(true);
    }
  }, [state.gameOver, state.hasWon, user, showScoreSavePrompt]);

  return (
    <main className="min-h-dvh flex flex-col items-center px-4 py-8 gap-6">
      <header className="max-w-screen-sm w-full">
        <div className="flex items-center justify-between mb-4">
          <Link
            href="/leaderboard"
            className="text-sm font-medium text-primary hover:underline"
          >
            Leaderboard
          </Link>
          <AuthButton />
        </div>
        <HUD
          size={state.size}
          score={state.score}
          bestScore={state.bestScore}
          onRestart={restart}
          onSizeChange={setSize}
        />
      </header>

      <section className="max-w-screen-sm w-full flex flex-col items-center gap-4">
        <Board
          board={state.board}
          size={state.size}
          hasWon={state.hasWon}
          gameOver={state.gameOver}
        />
        <Controls onMove={move} onRestart={restart} />
      </section>

      <GameModal
        hasWon={state.hasWon}
        gameOver={state.gameOver}
        score={state.score}
        user={user}
        onContinue={continueAfterWin}
        onRestart={restart}
      />

      <p className="text-sm text-muted-foreground text-center max-w-screen-sm">
        Use arrow keys to move. Press R to restart. Change board size in the
        HUD.
      </p>
    </main>
  );
}
