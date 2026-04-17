import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { AxiosError } from 'axios';

import { ApiErrorResponse } from '@src/lib/api-types';
import { authApi } from '@src/api/authApi';
import { useAuthStore } from '@src/stores/authStore';
import { LoginRequest, LoginResponse } from '@src/types/auth';

export const useLogin = () => {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation<LoginResponse, AxiosError<ApiErrorResponse>, LoginRequest>({
    mutationFn: (credentials) => authApi.login(credentials),
    onSuccess: async (data) => {
      // Save token and user to store (which persists token to SecureStore)
      await setAuth(data.access_token, data.user);
      router.replace('/(tabs)');
    },
  });
};

export const useLogout = () => {
  const router = useRouter();
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: () => authApi.logout(),
    onSettled: async () => {
      // Clear token and auth state regardless of server success or failure
      await clearAuth();

      // Clear all TanStack query cache to ensure no sensitive data is retained
      queryClient.clear();

      // Navigate back to login
      router.replace('/(auth)/login');
    },
  });
};

export const useGetProfile = () => {
  const setUser = useAuthStore((state) => state.setUser);

  return useQuery({
    queryKey: ['profile'],
    queryFn: async () => {
      const response = await authApi.getMe();
      setUser(response.user);
      return response.user;
    },
  });
};
