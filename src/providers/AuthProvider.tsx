import React, { useEffect } from 'react';
import { usePathname, useRouter, useSegments } from 'expo-router';

import { useAuthStore } from '@src/stores/authStore';

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const router = useRouter();
  const segments = useSegments();
  const pathname = usePathname();
  const loadStoredToken = useAuthStore((state: any) => state.loadStoredToken);
  const { isAuthenticated, isInitializing } = useAuthStore();

  // Load token on app mount
  useEffect(() => {
    loadStoredToken();
  }, [loadStoredToken]);

  // Handle routing based on auth state
  useEffect(() => {
    if (isInitializing) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Not logged in and trying to access protected screen -> Redirect to login
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      // Logged in but trying to access auth screen (e.g. login) -> Redirect to main tabs
      // Do nothing if we are already in the main app, to prevent infinite loops
      if (pathname !== '/(tabs)') {
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, isInitializing, segments, router, pathname]);

  return <>{children}</>;
}
