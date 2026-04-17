import { apiClient } from '@src/api/client';
import { GetMeResponse, LoginRequest, LoginResponse } from '@src/types/auth';

export const authApi = {
  /**
   * Login with username and password
   */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('api/login', credentials);
    console.log('accessToken', response.data.access_token);
    return response.data;
  },

  /**
   * Logout user and invalidate token on server
   */
  async logout(): Promise<void> {
    await apiClient.post('api/logout');
  },

  /**
   * Get current authenticated user profile
   */
  async getMe(): Promise<GetMeResponse> {
    const response = await apiClient.get<GetMeResponse>('api/me');
    return response.data;
  },
};
