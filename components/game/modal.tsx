"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/auth/auth-modal";
import { saveScore, getLocalBestScore } from "@/lib/scores/persistence";
import type { User } from "@/lib/auth/utils";

export function GameModal({
  hasWon,
  gameOver,
  score,
  user,
  onContinue,
  onRestart,
}: {
  hasWon: boolean;
  gameOver: boolean;
  score: number;
  user: User | null;
  onContinue: () => void;
  onRestart: () => void;
}) {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [scoreSaved, setScoreSaved] = useState(false);

  useEffect(() => {
    if ((gameOver || hasWon) && !scoreSaved) {
      if (user) {
        // Save to high scores if user is logged in
        saveScore(score, user.id, user.username);
      } else {
        // Save to local storage only if not logged in
        saveScore(score, null, null);
      }
      setScoreSaved(true);
    }
  }, [gameOver, hasWon, score, user, scoreSaved]);

  if (!hasWon && !gameOver) return null;

  const localBestScore = getLocalBestScore();
  const isNewLocalBest = score >= localBestScore;

  return (
    <>
      <div
        className="fixed inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center p-4 z-40"
        role="dialog"
        aria-modal="true"
        aria-label={hasWon ? "Win dialog" : "Game over dialog"}
      >
        <div className="bg-card text-card-foreground rounded-xl p-6 w-full max-w-sm shadow-lg">
          <h2 className="text-3xl font-bold mb-2">
            {hasWon ? "You won!" : "Game Over"}
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            {hasWon
              ? "You reached the 2048 tile. Continue or restart?"
              : "No more legal moves. Try again!"}
          </p>

          <div className="bg-background rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Final Score</p>
            <p className="text-4xl font-bold text-primary">{score}</p>
            {isNewLocalBest && (
              <p className="text-xs text-green-600 dark:text-green-400 mt-2">
                New personal best!
              </p>
            )}
          </div>

          {/* Auth reminder */}
          {!user && (
            <div className="bg-muted/50 rounded-lg p-4 mb-6 border border-border">
              <p className="text-sm font-medium mb-2">
                Want to compete with friends?
              </p>
              <p className="text-xs text-muted-foreground">
                Sign up to save your high score and see the leaderboard!
              </p>
            </div>
          )}

          <div className="space-y-3">
            <div className="flex items-center gap-2 justify-end">
              {hasWon && (
                <Button
                  variant="secondary"
                  onClick={onContinue}
                  aria-label="Continue game"
                >
                  Continue
                </Button>
              )}
              <Button onClick={onRestart} aria-label="Restart game">
                Restart
              </Button>
            </div>

            {/* Auth and leaderboard buttons */}
            <div className="flex gap-2 pt-2 border-t border-border">
              {user ? (
                <Link href="/leaderboard" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    View Leaderboard
                  </Button>
                </Link>
              ) : (
                <Button
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={() => setShowAuthModal(true)}
                >
                  Sign Up to Save Score
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}
    </>
  );
}
