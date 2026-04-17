import { BASE_URL } from './env';

type AvatarLike = string | { path?: string | null } | null | undefined;
type VideoLike = string | { path?: string | null } | null | undefined;

export function buildStorageUrl(path?: string | null): string | null {
  if (!path) return null;
  return `${BASE_URL}/storage/${path}`;
}

export function getAvatarUrl(avatar: AvatarLike): string | null {
  if (!avatar) return null;
  try {
    const avatarData = typeof avatar === 'string' ? JSON.parse(avatar) : avatar;
    if (avatarData?.path) {
      return buildStorageUrl(avatarData.path);
    }
  } catch (error) {
    console.error('Error parsing avatar:', error);
  }
  return null;
}

export function getVideoUrl(video: VideoLike): string | null {
  if (!video) return null;
  try {
    const videoData = typeof video === 'string' ? JSON.parse(video) : video;
    if (videoData?.path) {
      return buildStorageUrl(videoData.path);
    }
  } catch (error) {
    console.error('Error parsing video:', error);
  }
  return null;
}

export function buildLessonVideoStreamUrl(lessonId?: number | null): string | null {
  if (!Number.isFinite(lessonId) || !lessonId || lessonId <= 0) return null;
  return `${BASE_URL}/api/lessons/${lessonId}/video`;
}
