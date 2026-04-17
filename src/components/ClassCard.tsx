import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

import { colors, spacing, borderRadius } from '@src/lib';
import { Class } from '@src/types/classes';

interface ClassCardProps {
  classItem: Class;
  onPress: () => void;
}

export function ClassCard({ classItem, onPress }: ClassCardProps) {
  return (
    <TouchableOpacity 
      style={styles.cardContainer} 
      onPress={onPress} 
      activeOpacity={0.8}
    >
      {/* Gradient Border Effect */}
      <LinearGradient
        colors={colors.gradients.accent}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientBorder}
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <Ionicons 
                name="book" 
                size={20} 
                color={colors.primary[600]} 
              />
            </View>

            <View style={styles.titleContainer}>
              <Text style={styles.className}>{classItem.name}</Text>
              <Text style={styles.subjectName}>{classItem.subject_name}</Text>
            </View>

            <View style={styles.chevronContainer}>
              <Ionicons 
                name="chevron-forward" 
                size={20} 
                color={colors.primary[500]} 
              />
            </View>
          </View>

          <Text style={styles.description} numberOfLines={2}>
            {classItem.description}
          </Text>

          <View style={styles.footer}>
            <View style={styles.infoRow}>
              <Ionicons name="people-outline" size={14} color={colors.secondary[600]} />
              <Text style={styles.infoText}>Lớp {classItem.id}</Text>
            </View>
            
            {classItem.chat_enabled === 1 && (
              <View style={styles.badgeChat}>
                <Ionicons name="chatbubble-outline" size={13} color={colors.white} />
                <Text style={styles.badgeChatText}>Chat</Text>
              </View>
            )}
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    marginBottom: spacing.base,
    borderRadius: borderRadius.lg,
  },
  gradientBorder: {
    padding: 2,
    borderRadius: borderRadius.lg,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.base,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.tertiary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  titleContainer: {
    flex: 1,
  },
  className: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 2,
  },
  subjectName: {
    fontSize: 12,
    color: colors.primary[600],
    fontWeight: '600',
  },
  chevronContainer: {
    paddingLeft: spacing.xs,
  },
  description: {
    fontSize: 13,
    color: colors.text.secondary,
    lineHeight: 18,
    marginTop: spacing.xs,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.background.tertiary,
    marginTop: spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  infoText: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  badgeChat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.secondary[600],
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeChatText: {
    fontSize: 11,
    color: colors.white,
    fontWeight: '600',
  },
});
