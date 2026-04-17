export interface MediaFile {
  path: string;
  name: string;
  size: number;
  mime_type: string;
}

export interface Lesson {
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
  is_completed: number;
  locked: boolean;
}

export interface Chapter {
  id: number;
  title: string;
  description: string | null;
  content: string | null;
  video_url: MediaFile | null;
  attachment: MediaFile | null;
  position: number;
  created_at: string;
  updated_at: string;
  class_id: number;
  is_public: number;
  owner_teacher_id: number | null;
  lessons: Lesson[];
}

export interface ChaptersResponse {
  success: boolean;
  message: string;
  data: Chapter[];
}

