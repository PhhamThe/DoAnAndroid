import { useQuery } from '@tanstack/react-query';

import { lessonsApi } from '@src/api/lessonsApi';

export const useGetLessonDetail = (lessonId: number) => {
  return useQuery({
    queryKey: ['lesson-detail', lessonId],
    queryFn: () => lessonsApi.getById(lessonId),
    enabled: Number.isFinite(lessonId) && lessonId > 0,
  });
};

