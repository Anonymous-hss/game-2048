"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Podium } from "@/components/leaderboard/podium";
import { getTopScores, type HighScore } from "@/lib/scores/utils";

export default function LeaderboardPage() {
  const [topScores, setTopScores] = useState<HighScore[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const scores = getTopScores(10);
    setTopScores(scores);
    setIsLoading(false);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold">Leaderboard</h1>
          <Link href="/">
            <Button variant="secondary">Back to Game</Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading leaderboard...</p>
          </div>
        ) : topScores.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              No scores yet. Be the first to play!
            </p>
            <Link href="/">
              <Button>Play Game</Button>
            </Link>
          </div>
        ) : (
          <>
            <Podium scores={topScores.slice(0, 3)} />

            <div className="mt-12">
              <h2 className="text-2xl font-semibold mb-4">Top 10 Scores</h2>
              <div className="space-y-2">
                {topScores.map((score, index) => (
                  <div
                    key={score.id}
                    className="flex items-center justify-between p-4 bg-card rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-semibold text-muted-foreground w-8">
                        #{index + 1}
                      </span>
                      <div>
                        <p className="font-medium">{score.username}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(score.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-primary">
                      {score.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
