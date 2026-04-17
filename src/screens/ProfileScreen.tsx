import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  Image,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useGetProfile, useLogout } from '@src/queries/authQueries';
import { colors, spacing, borderRadius } from '@src/lib';
import { getAvatarUrl } from '@src/lib/file-utils';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { data: user, isLoading } = useGetProfile();
  const { mutate: logout, isPending } = useLogout();
  const studentInfo = user?.detail_info;

  const avatarUrl = getAvatarUrl(user?.avatar);
  const initials = user?.full_name.charAt(0).toUpperCase();

  const handleLogout = () => {
    logout();
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary[600]} />
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Avatar & Name */}
          {user && (
            <>
              <View style={[styles.profileHeader, { paddingTop: insets.top + spacing.base }]}>
                <View style={styles.avatarPlaceholder}>
                  {avatarUrl ? (
                    <Image 
                      source={{ uri: avatarUrl }} 
                      style={styles.avatarImage}
                    />
                  ) : (
                    <Text style={styles.avatarText}>{initials}</Text>
                  )}
                </View>
                <Text style={styles.fullName}>{user.full_name}</Text>
                <Text style={styles.username}>@{user.username}</Text>
              </View>

              {/* Info Sections */}
              {studentInfo && (
                <>
                  {/* Basic Info */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Thông tin cơ bản</Text>
                    <View style={styles.infoCard}>
                      <InfoRow
                        icon="card-outline"
                        label="Mã số sinh viên"
                        value={studentInfo.mssv}
                      />
                      <InfoRow
                        icon="mail-outline"
                        label="Email"
                        value={user.email}
                      />
                      <InfoRow
                        icon="call-outline"
                        label="Số điện thoại"
                        value={studentInfo.phone}
                      />
                      <InfoRow
                        icon="calendar-outline"
                        label="Ngày sinh"
                        value={new Date(studentInfo.birth_date).toLocaleDateString('vi-VN')}
                      />
                    </View>
                  </View>

                  {/* Academic Info */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Thông tin học tập</Text>
                    <View style={styles.infoCard}>
                      <InfoRow
                        icon="book-outline"
                        label="Chuyên ngành"
                        value={studentInfo.major.name}
                      />
                      <InfoRow
                        icon="school-outline"
                        label="Khoa"
                        value={studentInfo.faculty.name}
                      />
                    </View>
                  </View>

                  {/* Address */}
                  <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Địa chỉ</Text>
                    <View style={styles.infoCard}>
                      <Text style={styles.addressText}>{studentInfo.address}</Text>
                    </View>
                  </View>
                </>
              )}

              {/* Logout Button */}
              <View style={styles.section}>
                <TouchableOpacity
                  style={styles.logoutButton}
                  onPress={handleLogout}
                  disabled={isPending}
                >
                  {isPending ? (
                    <ActivityIndicator size="small" color={colors.error} />
                  ) : (
                    <>
                      <Ionicons name="log-out-outline" size={20} color={colors.error} />
                      <Text style={styles.logoutText}>Đăng xuất</Text>
                    </>
                  )}
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>
      )}
    </View>
  );
}

interface InfoRowProps {
  icon: string;
  label: string;
  value: string;
}

function InfoRow({ icon, label, value }: InfoRowProps) {
  return (
    <View style={styles.infoRow}>
      <Ionicons
        name={icon as any}
        size={18}
        color={colors.primary[600]}
        style={styles.infoIcon}
      />
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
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
  },
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[200],
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary[600],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.base,
  },
  avatarText: {
    color: colors.white,
    fontSize: 32,
    fontWeight: '700',
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  fullName: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  username: {
    fontSize: 14,
    color: colors.text.secondary,
  },
  section: {
    paddingHorizontal: spacing.base,
    marginTop: spacing.base,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: spacing.sm,
    textTransform: 'uppercase',
  },
  infoCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.neutral[200],
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
    borderBottomWidth: 1,
    borderBottomColor: colors.neutral[100],
  },
  infoIcon: {
    marginTop: 2,
    marginRight: spacing.sm,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: colors.text.secondary,
    marginBottom: 2,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 14,
    color: colors.text.primary,
    fontWeight: '500',
  },
  addressText: {
    fontSize: 14,
    color: colors.text.primary,
    lineHeight: 20,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.base,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.base,
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.error,
    marginVertical: spacing.base,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.error,
  },
});
