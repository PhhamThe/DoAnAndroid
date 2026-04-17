import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';

import { borderRadius, colors, spacing } from '@src/lib';
import { useGetChaptersByClass } from '@src/queries/classesQueries';
import { Chapter, Lesson } from '@src/types/chapters';

function countLessons(chapters: Chapter[]): number {
  return chapters.reduce((acc, chapter) => acc + (chapter.lessons?.length ?? 0), 0);
}

export default function LessonDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { classId } = useLocalSearchParams<{ classId?: string }>();
  const classIdNumber = Number(classId);
  const isValidClassId = Number.isFinite(classIdNumber) && classIdNumber > 0;

  const { data, isLoading, isFetching, isError, refetch } =
    useGetChaptersByClass(classIdNumber);

  const chapters = data?.data ?? [];
  const totalLessons = countLessons(chapters);

  const handleRefresh = async () => {
    await refetch();
  };

  const handleLessonPress = (lesson: Lesson) => {
    router.push(`/lessons/${lesson.id}` as any);
  };

  if (!isValidClassId) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.centerState}>
          <Text style={styles.stateTitle}>Khong tim thay lop hoc</Text>
          <Text style={styles.stateSubtitle}>Class ID khong hop le.</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {isLoading ? (
        <View style={styles.centerState}>
          <ActivityIndicator size="large" color={colors.primary[600]} />
          <Text style={styles.loadingText}>Dang tai tai lieu hoc tap...</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={isFetching}
              onRefresh={handleRefresh}
              tintColor={colors.primary[600]}
            />
          }
        >
          <LinearGradient
            colors={colors.gradients.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.header, { paddingTop: insets.top + spacing.base }]}
          >
            <View style={styles.headerTop}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
                activeOpacity={0.8}
              >
                <Ionicons name="arrow-back" size={20} color={colors.white} />
              </TouchableOpacity>
              <Text style={styles.headerTitle}>Tai lieu hoc tap</Text>
              <View style={styles.headerSpacer} />
            </View>

            <Text style={styles.headerMain}>Chuong hoc</Text>
            <Text style={styles.headerSub}>
              Lop {classIdNumber} • {chapters.length} chuong • {totalLessons} bai
            </Text>
          </LinearGradient>

          <View style={styles.body}>
            {isError ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={18} color={colors.error} />
                <Text style={styles.errorText}>Khong the tai danh sach chuong hoc.</Text>
              </View>
            ) : null}

            {chapters.length === 0 ? (
              <View style={styles.emptyBox}>
                <Ionicons name="folder-open-outline" size={22} color={colors.neutral[400]} />
                <Text style={styles.emptyText}>Chua co chuong nao.</Text>
              </View>
            ) : (
              <View style={styles.chapterList}>
                {chapters.map((chapter) => (
                  <View key={chapter.id} style={styles.chapterCard}>
                    <View style={styles.chapterHeader}>
                      <View style={styles.chapterIcon}>
                        <Ionicons name="albums-outline" size={18} color={colors.primary[600]} />
                      </View>
                      <View style={styles.chapterHeaderText}>
                        <Text style={styles.chapterTitle}>{chapter.title}</Text>
                        <Text style={styles.chapterMeta}>
                          {chapter.lessons?.length ?? 0} bai
                        </Text>
                      </View>
                    </View>

                    {chapter.lessons?.length ? (
                      <View style={styles.lessonList}>
                        {chapter.lessons.map((lesson) => {
                          const locked = !!lesson.locked;
                          const completed = Number(lesson.is_completed) === 1;
                          const hasVideo = !!lesson.video_url;
                          const hasAttachment = !!lesson.attachment;

                          return (
                            <TouchableOpacity
                              key={lesson.id}
                              style={[styles.lessonItem, locked && styles.lessonItemLocked]}
                              onPress={() => handleLessonPress(lesson)}
                              activeOpacity={0.85}
                              disabled={locked}
                            >
                              <View style={styles.lessonLeft}>
                                <Ionicons
                                  name={completed ? 'checkmark-circle' : 'ellipse-outline'}
                                  size={18}
                                  color={completed ? colors.success : colors.neutral[400]}
                                />
                              </View>

                              <View style={styles.lessonCenter}>
                                <Text
                                  style={[styles.lessonTitle, locked && styles.lessonTitleLocked]}
                                  numberOfLines={2}
                                >
                                  {lesson.title}
                                </Text>
                                <View style={styles.lessonBadges}>
                                  {hasVideo ? (
                                    <View style={styles.badge}>
                                      <Ionicons
                                        name="play-circle-outline"
                                        size={14}
                                        color={colors.primary[600]}
                                      />
                                      <Text style={styles.badgeText}>Video</Text>
                                    </View>
                                  ) : null}
                                  {hasAttachment ? (
                                    <View style={styles.badge}>
                                      <Ionicons
                                        name="attach-outline"
                                        size={14}
                                        color={colors.secondary[700]}
                                      />
                                      <Text style={styles.badgeText}>File</Text>
                                    </View>
                                  ) : null}
                                  {locked ? (
                                    <View style={styles.badgeLocked}>
                                      <Ionicons
                                        name="lock-closed-outline"
                                        size={14}
                                        color={colors.neutral[600]}
                                      />
                                      <Text style={styles.badgeLockedText}>Locked</Text>
                                    </View>
                                  ) : null}
                                </View>
                              </View>

                              <Ionicons
                                name="chevron-forward"
                                size={18}
                                color={colors.neutral[400]}
                              />
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    ) : (
                      <View style={styles.noLessonBox}>
                        <Text style={styles.noLessonText}>Chuong nay chua co bai hoc.</Text>
                      </View>
                    )}
                  </View>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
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
  headerMain: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  headerSub: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.9,
  },
  body: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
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
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    padding: spacing.base,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.neutral[200],
    marginBottom: spacing.base,
  },
  errorText: {
    flex: 1,
    color: colors.text.secondary,
    fontSize: 13,
  },
  emptyBox: {
    paddingVertical: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    gap: spacing.sm,
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: 13,
    fontWeight: '600',
  },
  chapterList: {
    gap: spacing.base,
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
    gap: spacing.sm,
    padding: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
    backgroundColor: colors.background.secondary,
  },
  chapterIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  chapterHeaderText: {
    flex: 1,
    gap: 2,
  },
  chapterTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text.primary,
  },
  chapterMeta: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: '600',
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
  lessonTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.text.primary,
  },
  lessonTitleLocked: {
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
  noLessonBox: {
    padding: spacing.base,
  },
  noLessonText: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: '600',
  },
});
