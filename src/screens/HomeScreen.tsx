import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  ActivityIndicator,
  RefreshControl,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useGetProfile } from '@src/queries/authQueries';
import { useGetClassesByStudent } from '@src/queries/classesQueries';
import { ClassCard } from '@src/components/ClassCard';
import { colors, spacing } from '@src/lib';
import { getAvatarUrl } from '@src/lib/file-utils';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { data: user, isLoading: profileLoading, refetch: refetchProfile } = useGetProfile();
  const {
    data: classesResponse,
    isLoading: classesLoading,
    refetch: refetchClasses,
  } = useGetClassesByStudent();

  const isLoading = profileLoading || classesLoading;
  const classes = classesResponse?.data || [];
  const studentInfo = user?.detail_info;

  const avatarUrl = getAvatarUrl(user?.avatar);
  const initials = user?.full_name.charAt(0).toUpperCase();

  const handleRefresh = async () => {
    await Promise.all([refetchProfile(), refetchClasses()]);
  };

  const handleClassPress = (classId: number) => {
    router.push(`/class/${classId}` as any);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary[600]} />
          <Text style={styles.loadingText}>Đang tải thông tin...</Text>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={handleRefresh}
              tintColor={colors.primary[600]}
            />
          }
        >
          {/* Header with Gradient */}
          <LinearGradient
            colors={colors.gradients.hero}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.headerGradient, { paddingTop: insets.top + spacing.base }]}
          >
            {user && studentInfo && (
              <View style={styles.headerContent}>
                <View style={styles.avatarPlaceholder}>
                  {avatarUrl ? (
                    <Image 
                      source={{ uri: avatarUrl }} 
                      style={styles.avatarImage}
                    />
                  ) : (
                    <Text style={styles.avatarText}>
                      {initials}
                    </Text>
                  )}
                </View>

                <View style={styles.headerInfo}>
                  <Text style={styles.welcomeText}>Xin chào,</Text>
                  <Text style={styles.studentName}>{user.full_name}</Text>
                  <View style={styles.majorBadge}>
                    <Ionicons name="book" size={12} color={colors.primary[600]} />
                    <Text style={styles.majorName}>{studentInfo.major.name}</Text>
                  </View>
                </View>

                <View style={styles.bellIcon}>
                  <Ionicons name="notifications-outline" size={24} color={colors.white} />
                </View>
              </View>
            )}
          </LinearGradient>

          {/* Welcome Banner */}
          <View style={styles.welcomeBanner}>
            <View style={styles.bannerContent}>
              <Ionicons name="star" size={24} color={colors.primary[600]} />
              <View style={styles.bannerText}>
                <Text style={styles.bannerTitle}>Tiếp tục học tập hôm nay</Text>
                <Text style={styles.bannerSubtitle}>Hoàn thành các bài tập của bạn</Text>
              </View>
            </View>
          </View>

          {/* Quick Stats */}
          {classes.length > 0 && (
            <View style={styles.statsSection}>
              <View style={styles.statCard}>
                <View style={styles.statIconBox} >
                  <Ionicons name="book" size={20} color={colors.primary[600]} />
                </View>
                <Text style={styles.statValue}>{classes.length}</Text>
                <Text style={styles.statLabel}>Lớp học</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.statIconBox, { backgroundColor: colors.secondary[100] }]}>
                  <Ionicons name="chatbubble" size={20} color={colors.secondary[600]} />
                </View>
                <Text style={styles.statValue}>
                  {classes.filter(c => c.chat_enabled === 1).length}
                </Text>
                <Text style={styles.statLabel}>Có chat</Text>
              </View>

              <View style={styles.statCard}>
                <View style={[styles.statIconBox, { backgroundColor: colors.background.tertiary }]}>
                  <Ionicons name="checkmark-circle" size={20} color={colors.primary[600]} />
                </View>
                <Text style={styles.statValue}>0</Text>
                <Text style={styles.statLabel}>Hoàn thành</Text>
              </View>
            </View>
          )}

          {/* Classes Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View style={styles.sectionTitleContainer}>
                <Ionicons name="book-outline" size={20} color={colors.primary[600]} />
                <Text style={styles.sectionTitle}>
                  Các lớp học ({classes.length})
                </Text>
              </View>
            </View>

            {classes.length > 0 ? (
              <View style={styles.classList}>
                {classes.map((classItem) => (
                  <ClassCard
                    key={classItem.id}
                    classItem={classItem}
                    onPress={() => handleClassPress(classItem.id)}
                  />
                ))}
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyStateText}>Hiện tại bạn chưa có lớp học nào</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.base,
  },
  loadingText: {
    color: colors.text.secondary,
    fontSize: 14,
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  headerGradient: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
    paddingBottom: spacing.lg,
    marginBottom: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  avatarPlaceholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  avatarText: {
    color: colors.primary[600],
    fontSize: 28,
    fontWeight: '700',
  },
  avatarImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  headerInfo: {
    flex: 1,
  },
  welcomeText: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.9,
    marginBottom: spacing.xs,
  },
  studentName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
    marginBottom: spacing.xs,
  },
  majorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  majorName: {
    fontSize: 11,
    color: colors.white,
    fontWeight: '500',
  },
  bellIcon: {
    padding: spacing.xs,
  },
  welcomeBanner: {
    marginHorizontal: spacing.base,
    marginBottom: spacing.lg,
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
    backgroundColor: colors.background.tertiary,
    padding: spacing.base,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary[600],
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  bannerSubtitle: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  statsSection: {
    flexDirection: 'row',
    gap: spacing.base,
    marginHorizontal: spacing.base,
    marginBottom: spacing.lg,
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.base,
    alignItems: 'center',
    gap: spacing.xs,
    borderWidth: 1,
    borderColor: colors.primary[100],
  },
  statIconBox: {
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.text.secondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: spacing.base,
  },
  sectionHeader: {
    marginBottom: spacing.base,
    marginTop: spacing.base,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
  },
  classList: {
    gap: spacing.xs,
  },
  emptyState: {
    paddingVertical: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.primary[200],
    borderStyle: 'dashed',
  },
  emptyStateText: {
    color: colors.text.secondary,
    fontSize: 14,
  },
});
