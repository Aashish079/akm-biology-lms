import { UserInfo } from './api';

const TOKEN_KEY = 'access_token';
const USER_KEY = 'user';

export const setAuthData = (token: string, user: UserInfo): void => {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getStoredToken = (): string | null => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
};

export const getStoredUser = (): UserInfo | null => {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem(USER_KEY);
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const clearAuthData = (): void => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  // NOTE: Do NOT remove device_id - it should persist across login/logout
  // The device_id represents this browser/device and is freed on the server during logout
};

export const isAuthenticated = (): boolean => {
  return !!getStoredToken();
};

export const isStudent = (user: UserInfo | null): boolean => {
  return user?.role === 'student';
};

export const isAdmin = (user: UserInfo | null): boolean => {
  return user?.role === 'admin';
};
