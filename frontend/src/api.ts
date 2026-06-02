const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000/api/v1';

export const AUTH_TOKEN_KEY = 'crop_ai_token';
export const AUTH_USER_KEY = 'crop_ai_user';

export interface SessionUser {
  id: string;
  email: string;
  fullName: string;
}

export interface AuthResponse {
  accessToken: string;
  user: SessionUser;
}

export interface PredictionResponse {
  id?: string;
  top?: {
    plant: string;
    condition: string;
    confidence: number;
  };
  top5?: Array<{
    rank: number;
    plant: string;
    condition: string;
    confidence: number;
  }>;
  recommendation?: string;
  recommendationSource?: string;
  createdAt?: string;
  uploadedImageUrl?: string;
  // Error response fields
  error?: string;
  message?: string;
  confidence?: number;
  suggestion?: string;
  warning?: string;
}

export interface PredictionHistoryItem {
  id: string;
  imageName: string;
  plant: string;
  condition: string;
  confidence: number;
  recommendation: string;
  sourceModel: string;
  createdAt: string;
}

async function parseError(response: Response, fallback: string): Promise<never> {
  let msg = fallback;
  try {
    const data = (await response.json()) as { message?: string | string[] };
    if (Array.isArray(data.message)) {
      msg = data.message.join(', ');
    } else if (typeof data.message === 'string') {
      msg = data.message;
    }
  } catch {
    const text = await response.text();
    if (text) msg = text;
  }
  throw new Error(msg);
}

export function saveSession(auth: AuthResponse) {
  localStorage.setItem(AUTH_TOKEN_KEY, auth.accessToken);
  localStorage.setItem(AUTH_USER_KEY, JSON.stringify(auth.user));
}

export function clearSession() {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
}

export function loadSession(): { token: string; user: SessionUser } | null {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const userRaw = localStorage.getItem(AUTH_USER_KEY);
  if (!token || !userRaw) return null;

  try {
    const user = JSON.parse(userRaw) as SessionUser;
    return { token, user };
  } catch {
    clearSession();
    return null;
  }
}

export async function signup(input: { fullName: string; email: string; password: string }): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    await parseError(response, 'Signup failed');
  }

  return (await response.json()) as AuthResponse;
}

export async function login(input: { email: string; password: string }): Promise<AuthResponse> {
  const response = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });

  if (!response.ok) {
    await parseError(response, 'Login failed');
  }

  return (await response.json()) as AuthResponse;
}

export async function getMe(token: string): Promise<SessionUser> {
  const response = await fetch(`${API_BASE}/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    await parseError(response, 'Failed to load profile');
  }

  return (await response.json()) as SessionUser;
}

export async function createPrediction(
  file: File,
  useRembg: boolean,
  useTta: boolean,
  token: string,
): Promise<PredictionResponse> {
  const form = new FormData();
  form.append('file', file);
  form.append('use_rembg', String(useRembg));
  form.append('use_tta', String(useTta));

  const response = await fetch(`${API_BASE}/predictions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });

  if (!response.ok) {
    await parseError(response, 'Prediction failed');
  }

  return (await response.json()) as PredictionResponse;
}

export async function fetchPredictionHistory(token: string): Promise<PredictionHistoryItem[]> {
  const response = await fetch(`${API_BASE}/predictions`, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!response.ok) {
    await parseError(response, 'Failed to load history');
  }

  return (await response.json()) as PredictionHistoryItem[];
}
