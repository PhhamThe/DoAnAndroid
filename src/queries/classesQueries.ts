import { useQuery } from '@tanstack/react-query';

import { classesApi } from '@src/api/classesApi';

export const useGetClassesByStudent = () => {
  return useQuery({
    queryKey: ['classes'],
    queryFn: () => classesApi.getByStudent(),
  });
};

export const useGetClassDetail = (id: number) => {
  return useQuery({
    queryKey: ['class-detail', id],
    queryFn: () => classesApi.getDetail(id),
    enabled: Number.isFinite(id) && id > 0,
  });
};

export const useGetChaptersByClass = (classId: number) => {
  return useQuery({
    queryKey: ['chapters', classId],
    queryFn: () => classesApi.getAllChapters(classId),
    enabled: Number.isFinite(classId) && classId > 0,
  });
};
