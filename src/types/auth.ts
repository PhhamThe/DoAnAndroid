/**
 * Login request payload
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Login response from /api/login
 */
export interface LoginResponse {
  access_token: string;
  token_type: string;
  user: User;
}

/**
 * Major info
 */
export interface Major {
  id: number;
  name: string;
  description: string;
}

/**
 * Faculty info
 */
export interface Faculty {
  id: number;
  name: string;
  description: string;
}

/**
 * Student detail info
 */
export interface StudentDetail {
  mssv: string;
  address: string;
  phone: string;
  birth_date: string;
  gender: string | null;
  description: string | null;
  major_id: number;
  major: Major;
  faculty: Faculty;
}

/**
 * User model
 */
export interface User {
  id: number;
  username: string;
  full_name: string;
  email: string;
  role: string;
  avatar?: string | null;
  detail_info?: StudentDetail;
  created_at?: string;
  updated_at?: string;
}

/**
 * Get current user response
 */
export interface GetMeResponse {
  success: boolean;
  user: User;
}
