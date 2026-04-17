import { apiClient } from '@src/api/client';
import { ClassDetailResponse, ClassListResponse } from '@src/types/classes';
import { ChaptersResponse } from '@src/types/chapters';

export const classesApi = {
  async getByStudent(): Promise<ClassListResponse> {
    const response = await apiClient.get<ClassListResponse>('api/class_list_by_student');
    return response.data;
  },

  async getDetail(id: number): Promise<ClassDetailResponse> {
    const response = await apiClient.get<ClassDetailResponse>(`api/get-class-detail/${id}`);
    return response.data;
  },

  async getAllChapters(classId: number): Promise<ChaptersResponse> {
    const response = await apiClient.get<ChaptersResponse>(`api/get_all_chapters/${classId}`);
    return response.data;
  },
};
