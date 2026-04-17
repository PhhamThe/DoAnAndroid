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

import { colors, spacing, borderRadius } from '@src/lib';
import { useGetClassDetail } from '@src/queries/classesQueries';

export default function ClassDetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const classId = Number(id);
  const isValidId = Number.isFinite(classId) && classId > 0;

  const { data, isLoading, isFetching, isError, refetch } = useGetClassDetail(classId);
  const classDetail = data?.data;
  const description = classDetail?.description?.trim();

  const menuItems = [
    {
      key: 'practice',
      label: 'Bai thuc hanh',
      icon: 'construct-outline',
      iconBg: colors.primary[100],
      iconColor: colors.primary[600],
    },
    {
      key: 'materials',
      label: 'Tai lieu hoc tap',
      icon: 'document-text-outline',
      iconBg: colors.secondary[100],
      iconColor: colors.secondary[600],
    },
    {
      key: 'tests',
      label: 'Kiem tra',
      icon: 'checkbox-outline',
      iconBg: colors.background.tertiary,
      iconColor: colors.primary[600],
    },
    {
      key: 'discussion',
      label: 'Thao luan',
      icon: 'chatbubbles-outline',
      iconBg: colors.secondary[50],
      iconColor: colors.secondary[700],
    },
    {
      key: 'grades',
      label: 'Diem so',
      icon: 'bar-chart-outline',
      iconBg: colors.primary[50],
      iconColor: colors.primary[700],
    },
  ];

  const handleRefresh = async () => {
    await refetch();
  };

  const handleOptionPress = (key: string) => {
    if (!isValidId) return;
    if (key === 'materials') {
      router.push(`/lesson-details/${classId}` as any);
    }
  };

  if (!isValidId) {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <View style={styles.centerState}>
          <Text style={styles.stateTitle}>Khong tim thay lop hoc</Text>
          <Text style={styles.stateSubtitle}>ID lop hoc khong hop le.</Text>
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
          <Text style={styles.loadingText}>Dang tai thong tin lop hoc...</Text>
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
              <Text style={styles.headerTitle}>Chi tiet lop</Text>
              <View style={styles.headerSpacer} />
            </View>

            <Text style={styles.className}>{classDetail?.name ?? 'Lop hoc'}</Text>
            {!!classDetail?.subject_name && (
              <Text style={styles.subjectName}>{classDetail.subject_name}</Text>
            )}

            {!!description && (
              <Text style={styles.description} numberOfLines={3}>
                {description}
              </Text>
            )}

            <View style={styles.metaRow}>
              <View style={styles.metaItem}>
                <Ionicons name="school-outline" size={14} color={colors.white} />
                <Text style={styles.metaText}>Lop {classDetail?.id ?? classId}</Text>
              </View>

              {classDetail?.chat_enabled === 1 && (
                <View style={styles.chatBadge}>
                  <Ionicons name="chatbubble-ellipses-outline" size={12} color={colors.white} />
                  <Text style={styles.chatBadgeText}>Chat</Text>
                </View>
              )}
            </View>
          </LinearGradient>

          <View style={styles.body}>
            <Text style={styles.sectionTitle}>Lua chon</Text>

            {isError || !classDetail ? (
              <View style={styles.errorBox}>
                <Ionicons name="alert-circle-outline" size={18} color={colors.error} />
                <Text style={styles.errorText}>Khong the tai thong tin lop hoc.</Text>
              </View>
            ) : null}

            <View style={styles.menuList}>
              {menuItems.map((item) => (
                <TouchableOpacity
                  key={item.key}
                  style={styles.menuItem}
                  onPress={() => handleOptionPress(item.key)}
                  activeOpacity={0.8}
                >
                  <View style={[styles.menuIcon, { backgroundColor: item.iconBg }]}>
                    <Ionicons name={item.icon as any} size={20} color={item.iconColor} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  <Ionicons name="chevron-forward" size={18} color={colors.neutral[400]} />
                </TouchableOpacity>
              ))}
            </View>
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
  className: {
    color: colors.white,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: spacing.xs,
  },
  subjectName: {
    color: colors.white,
    fontSize: 14,
    opacity: 0.9,
    marginBottom: spacing.sm,
  },
  description: {
    color: colors.white,
    fontSize: 12,
    opacity: 0.85,
    lineHeight: 18,
    marginBottom: spacing.base,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.base,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  chatBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  chatBadgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '600',
  },
  body: {
    paddingHorizontal: spacing.base,
    paddingTop: spacing.base,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
    textTransform: 'uppercase',
    marginBottom: spacing.base,
  },
  menuList: {
    gap: spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
    borderWidth: 1,
    borderColor: colors.neutral[100],
    gap: spacing.base,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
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
});

