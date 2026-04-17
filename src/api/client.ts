import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@src/stores/authStore';
import { BASE_URL } from '@src/lib/env';

/**
 * Base URL cho API
 * Set via .env: EXPO_PUBLIC_BASE_URL
 * Thay đổi IP/domain phù hợp với backend Laravel của bạn.
 * - Emulator Android: 10.0.2.2
 * - Thiết bị thật cùng WiFi: dùng IP LAN máy tính (VD: 192.168.1.x)
 */
/**
 * Axios instance đã cấu hình sẵn
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

/**
 * Request Interceptor
 * Tự động gắn Bearer token vào mọi request
 */
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * Handle 401 Unauthorized → auto logout
 */
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token hết hạn hoặc không hợp lệ → clear auth
      useAuthStore.getState().clearAuth();
    }
    return Promise.reject(error);
  }
);

export { apiClient, BASE_URL };
