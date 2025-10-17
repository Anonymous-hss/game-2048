export interface User {
  id: string;
  email: string;
  username: string;
}

export interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
}

const USERS_KEY = "2048_users";
const CURRENT_USER_KEY = "2048_current_user";

// Simple hash function for demo purposes (NOT secure for production)
function simpleHash(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  return Math.abs(hash).toString(36);
}

export function signup(
  email: string,
  password: string,
  username: string
): { success: boolean; error?: string } {
  const users = getAllUsers();

  if (users.some((u) => u.email === email)) {
    return { success: false, error: "Email already registered" };
  }

  if (username.length < 2) {
    return { success: false, error: "Username must be at least 2 characters" };
  }

  const newUser: User & { passwordHash: string } = {
    id: Math.random().toString(36).substr(2, 9),
    email,
    username,
    passwordHash: simpleHash(password),
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // Auto-login after signup
  setCurrentUser(newUser);

  return { success: true };
}

export function login(
  email: string,
  password: string
): { success: boolean; user?: User; error?: string } {
  const users = getAllUsers();
  const user = users.find((u) => u.email === email);

  if (!user) {
    return { success: false, error: "Email not found" };
  }

  const passwordHash = simpleHash(password);
  if ((user as any).passwordHash !== passwordHash) {
    return { success: false, error: "Incorrect password" };
  }

  const { passwordHash: _, ...userWithoutPassword } = user as any;
  setCurrentUser(userWithoutPassword);

  return { success: true, user: userWithoutPassword };
}

export function logout(): void {
  localStorage.removeItem(CURRENT_USER_KEY);
}

export function getCurrentUser(): User | null {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  return stored ? JSON.parse(stored) : null;
}

export function setCurrentUser(user: User): void {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

function getAllUsers(): (User & { passwordHash: string })[] {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
}
