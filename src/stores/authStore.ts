import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { User } from '@src/types/auth';

const TOKEN_KEY = 'auth_token';

interface AuthState {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
  isInitializing: boolean;

  // Actions
  setAuth: (token: string, user: User) => Promise<void>;
  clearAuth: () => Promise<void>;
  loadStoredToken: () => Promise<void>;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: null,
  user: null,
  isAuthenticated: false,
  isInitializing: true,

  setAuth: async (token: string, user: User) => {
    try {
      await SecureStore.setItemAsync(TOKEN_KEY, token);
      set({ token, user, isAuthenticated: true });
    } catch (error) {
      console.error('Error saving auth token:', error);
    }
  },

  clearAuth: async () => {
    try {
      await SecureStore.deleteItemAsync(TOKEN_KEY);
      set({ token: null, user: null, isAuthenticated: false });
    } catch (error) {
      console.error('Error clearing auth token:', error);
    }
  },

  loadStoredToken: async () => {
    try {
      set({ isInitializing: true });
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      
      if (token) {
        set({ token, isAuthenticated: true });
      } else {
        set({ token: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Error loading stored token:', error);
      set({ token: null, isAuthenticated: false });
    } finally {
      set({ isInitializing: false });
    }
  },

  setUser: (user: User) => {
    set({ user });
  },
}));
