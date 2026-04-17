/**
 * Class model
 */
export interface Class {
  id: number;
  name: string;
  description: string;
  subject_id: number;
  teacher_id: number;
  semester_id: number;
  subject_name: string;
  chat_enabled: number;
  chat_teacher_only: number;
  last_message_at: string | null;
  last_message_id: string | null;
  created_at: string;
  updated_at: string;
}

/**
 * Class list response
 */
export interface ClassListResponse {
  success: boolean;
  message: string;
  data: Class[];
}

/**
 * Class detail response
 */
export interface ClassDetailResponse {
  success: boolean;
  message: string;
  data: Class;
}
