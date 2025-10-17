// Score management utilities
export interface HighScore {
  id: string;
  userId: string;
  username: string;
  score: number;
  timestamp: number;
}

const HIGH_SCORES_KEY = "2048_high_scores";

export function saveHighScore(
  userId: string,
  username: string,
  score: number
): void {
  const scores = getHighScores();

  const newScore: HighScore = {
    id: Math.random().toString(36).substr(2, 9),
    userId,
    username,
    score,
    timestamp: Date.now(),
  };

  scores.push(newScore);
  scores.sort((a, b) => b.score - a.score);

  // Keep only top 100 scores
  const topScores = scores.slice(0, 100);
  localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(topScores));
}

export function getHighScores(): HighScore[] {
  const stored = localStorage.getItem(HIGH_SCORES_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getUserHighScore(userId: string): number {
  const scores = getHighScores();
  const userScores = scores.filter((s) => s.userId === userId);
  return userScores.length > 0
    ? Math.max(...userScores.map((s) => s.score))
    : 0;
}

export function getTopScores(limit = 10): HighScore[] {
  return getHighScores().slice(0, limit);
}
