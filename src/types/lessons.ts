import { MediaFile } from '@src/types/chapters';

export interface LessonDetail {
  id: number;
  chapter_id: number;
  title: string;
  content: string | null;
  video_url: MediaFile | null;
  attachment: MediaFile | null;
  position: number;
  created_at: string;
  updated_at: string;
  is_public: number;
  owner_teacher_id: number | null;
  class_id: number;
  is_completed: number;
}

export interface LessonDetailResponse {
  success: boolean;
  message: string;
  data: LessonDetail;
}

