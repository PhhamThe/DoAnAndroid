import { apiClient } from '@src/api/client';
import { LessonDetailResponse } from '@src/types/lessons';

export const lessonsApi = {
  async getById(lessonId: number): Promise<LessonDetailResponse> {
    const response = await apiClient.get<LessonDetailResponse>(`api/lessons/${lessonId}`);
    return response.data;
  },
};

