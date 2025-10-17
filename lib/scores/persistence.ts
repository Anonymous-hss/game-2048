// Smart score persistence logic
import { saveHighScore, getUserHighScore } from "./utils";

export interface LocalScore {
  score: number;
  timestamp: number;
  boardSize: number;
}

const LOCAL_SCORES_KEY = "2048_local_scores";

export function saveScore(
  score: number,
  userId: string | null,
  username: string | null,
  boardSize = 4
): void {
  // Always save to local storage
  saveLocalScore(score, boardSize);

  // If user is logged in and this is their best score, save to high scores
  if (userId && username) {
    const userBestScore = getUserHighScore(userId);
    if (score > userBestScore) {
      saveHighScore(userId, username, score);
    }
  }
}

export function saveLocalScore(score: number, boardSize = 4): void {
  const scores = getLocalScores();

  const newScore: LocalScore = {
    score,
    timestamp: Date.now(),
    boardSize,
  };

  scores.push(newScore);
  // Keep last 50 local scores
  const recentScores = scores.slice(-50);
  localStorage.setItem(LOCAL_SCORES_KEY, JSON.stringify(recentScores));
}

export function getLocalScores(): LocalScore[] {
  const stored = localStorage.getItem(LOCAL_SCORES_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function getLocalBestScore(): number {
  const scores = getLocalScores();
  return scores.length > 0 ? Math.max(...scores.map((s) => s.score)) : 0;
}
