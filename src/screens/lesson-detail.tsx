

import React from 'react';
import { ActivityIndicator, Linking, RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as WebBrowser from 'expo-web-browser';
import { useEvent } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';

import { borderRadius, colors, spacing } from '@src/lib';
import { useGetLessonDetail } from '@src/queries/lessonsQueries';
import { useGetChaptersByClass } from '@src/queries/classesQueries';
import { useAuthStore } from '@src/stores/authStore';

const getFullUrl = (path?: string) => path ? `https://your-domain.com/storage/${path}` : null;

export default function LessonDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { lessonId } = useLocalSearchParams<{ lessonId: string }>();
  const token = useAuthStore((state) => state.token);
  const [openChapters, setOpenChapters] = React.useState<Record<number, boolean>>({});

  // 1. Data Fetching
  const { data: lessonRes, isLoading, isFetching, refetch: refetchL } = useGetLessonDetail(Number(lessonId));
  const lesson = lessonRes?.data;

  const { data: chaptersRes, isFetching: chaptersFetching, refetch: refetchC } = useGetChaptersByClass(lesson?.class_id ?? 0);
  const chapters = chaptersRes?.data ?? [];

  // 2. Video Logic (Đã rút gọn)
  const videoUri = getFullUrl(lesson?.video_url?.path);
  const player = useVideoPlayer(videoUri ? {
    uri: videoUri,
    headers: { Authorization: `Bearer ${token}`, 'Accept-Encoding': 'identity' }
  } : null, p => {
    p.loop = false;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });

  // 3. Handlers
  const handleRefresh = () => { Promise.all([refetchL(), refetchC()]); };

  const openUrl = async (url: string | null) => {
    if (!url) return;
    await WebBrowser.openBrowserAsync(url).catch(() => Linking.openURL(url));
  };

  if (isLoading) return (
    <View style={styles.centerState}>
      <ActivityIndicator size="large" color={colors.primary[600]} />
      <Text>Đang tải bài giảng...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <ScrollView
        refreshControl={<RefreshControl refreshing={isFetching || chaptersFetching} onRefresh={handleRefresh} />}
      >
        <LinearGradient colors={colors.gradients.hero} style={[styles.header, { paddingTop: insets.top + spacing.base }]}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={20} color={colors.white} />
          </TouchableOpacity>
          <Text style={styles.lessonTitle}>{lesson?.title}</Text>
          <Text style={styles.lessonMeta}>Lớp {lesson?.class_id} | Chương {lesson?.chapter_id}</Text>
        </LinearGradient>

        <View style={styles.body}>
          {/* Section Video */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Video bài giảng</Text>
            {videoUri ? (
              <View style={styles.videoCard}>
                <VideoView player={player} style={styles.video} nativeControls contentFit="contain" />
                <View style={styles.videoMetaRow}>
                  <View style={styles.videoMetaMain}>
                    <Text style={styles.cardTitle}>{lesson?.video_url?.name}</Text>
                  </View>
                  {status === 'loading' && <ActivityIndicator color={colors.primary[600]} />}
                </View>
              </View>
            ) : (
              <View style={styles.mutedCard}><Text>Chưa có video</Text></View>
            )}
          </View>

          {/* Section Tài liệu */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tài liệu</Text>
            {lesson?.attachment ? (
              <TouchableOpacity style={styles.card} onPress={() => openUrl(getFullUrl(lesson?.attachment?.path))}>
                <View style={styles.cardRow}>
                  <Ionicons name="document-text" size={20} color={colors.secondary[700]} />
                  <Text style={styles.cardTitle} numberOfLines={1}>{lesson?.attachment?.name}</Text>
                  <Ionicons name="download-outline" size={18} />
                </View>
              </TouchableOpacity>
            ) : (
              <View style={styles.mutedCard}><Text>Không có tài liệu</Text></View>
            )}
          </View>

          {/* Danh sách chương - Giữ nguyên logic đóng mở đơn giản */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Nội dung khóa học</Text>
            {chapters.map(ch => (
              <View key={ch.id} style={styles.chapterCard}>
                <TouchableOpacity
                  style={styles.chapterHeader}
                  onPress={() => setOpenChapters(p => ({ ...p, [ch.id]: !p[ch.id] }))}
                >
                  <Text style={styles.chapterTitle}>{ch.title}</Text>
                  <Ionicons name={openChapters[ch.id] ? "chevron-up" : "chevron-down"} size={18} />
                </TouchableOpacity>

                {openChapters[ch.id] && ch.lessons?.map(ls => (
                  <TouchableOpacity
                    key={ls.id}
                    style={[styles.lessonItem, ls.id === Number(lessonId) && styles.lessonItemActive]}
                    onPress={() => router.replace(`/lessons/${ls.id}`)}
                  >
                    <Ionicons name={ls.id === Number(lessonId) ? "play-circle" : "ellipse-outline"} size={16} />
                    <Text style={styles.lessonItemTitle}>{ls.title}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

// ... Styles giữ nguyên như bạn cung cấp ...

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    paddingBottom: spacing['6xl'],
  },
  header: {
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.xl,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.base,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  headerSpacer: {
    width: 36,
  },
  lessonTitle: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  lessonMeta: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.9,
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
    gap: spacing.base,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  stateTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  stateSubtitle: {
    fontSize: 12,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.secondary,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    padding: spacing.base,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMain: {
    flex: 1,
    gap: 2,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
  },
  cardSub: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary[700],
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
  },
  outlineButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.primary[200],
    backgroundColor: colors.primary[50],
  },
  outlineButtonText: {
    color: colors.primary[700],
    fontSize: 12,
    fontWeight: '700',
  },
  videoCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    overflow: 'hidden',
  },
  videoShell: {
    backgroundColor: colors.black,
    width: '100%',
    aspectRatio: 16 / 9,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
  videoMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.base,
  },
  videoMetaMain: {
    flex: 1,
    gap: 2,
  },
  videoErrorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
    paddingTop: 0,
  },
  videoErrorText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: '600',
  },
  videoErrorLink: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.neutral[100],
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  videoErrorLinkText: {
    color: colors.text.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  videoHintRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
    paddingTop: 0,
  },
  videoHintText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
  mutedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    backgroundColor: colors.white,
  },
  mutedText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  contentCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    padding: spacing.base,
  },
  contentText: {
    fontSize: 13,
    color: colors.text.primary,
    lineHeight: 18,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  errorText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  chapterList: {
    gap: spacing.base,
  },
  listMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  listMetaText: {
    color: colors.text.secondary,
    fontSize: 12,
    fontWeight: '600',
  },
  chapterCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    overflow: 'hidden',
  },
  chapterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.base,
    backgroundColor: colors.background.secondary,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  chapterHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  chapterHeaderText: {
    flex: 1,
    gap: 2,
  },
  chapterTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
  },
  chapterSub: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.text.secondary,
  },
  lessonList: {
    paddingVertical: spacing.xs,
  },
  lessonItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  lessonItemActive: {
    backgroundColor: colors.primary[50],
  },
  lessonItemLocked: {
    opacity: 0.75,
  },
  lessonLeft: {
    width: 22,
    alignItems: 'center',
  },
  lessonCenter: {
    flex: 1,
    gap: spacing.xs,
  },
  lessonItemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
  },
  lessonItemTitleActive: {
    color: colors.primary[800],
  },
  lessonItemTitleLocked: {
    color: colors.text.secondary,
  },
  lessonBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.neutral[50],
  },
  badgeText: {
    fontSize: 11,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  badgeLocked: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: colors.neutral[100],
  },
  badgeLockedText: {
    fontSize: 11,
    color: colors.neutral[700],
    fontWeight: '700',
  },
});
