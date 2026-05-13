import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Users } from 'lucide-react-native';
import { Challenge } from '../types';
import { COLORS, SPACING, RADIUS } from '../constants/theme';

interface ChallengeCardProps {
  challenge: Challenge;
  onPress: () => void;
}

const { width } = Dimensions.get('window');

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, onPress }) => {
  const hoursUntilStart = Math.floor(
    (challenge.startDate.getTime() - Date.now()) / (1000 * 60 * 60)
  );
  const daysUntilStart = Math.floor(hoursUntilStart / 24);

  const getCountdownText = () => {
    if (daysUntilStart > 0) return `STARTS IN ${daysUntilStart}D`;
    if (hoursUntilStart > 0) return `STARTS IN ${hoursUntilStart}H`;
    if (challenge.status === 'active') return 'HAPPENING NOW';
    return 'COMPLETED';
  };

  const getStatusColor = () => {
    if (challenge.status === 'active') return COLORS.warning;
    if (challenge.status === 'upcoming') return COLORS.info;
    return COLORS.success;
  };

  const styles = StyleSheet.create({
    container: {
      width: width - SPACING.lg * 2,
      marginBottom: SPACING.lg,
      marginHorizontal: SPACING.lg,
    },
    card: {
      backgroundColor: COLORS.surface,
      borderRadius: RADIUS.xl,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    heroSection: {
      backgroundColor: COLORS.surfaceLight,
      height: 150,
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 60,
      position: 'relative',
    },
    heroEmoji: {
      fontSize: 60,
    },
    badge: {
      position: 'absolute',
      top: SPACING.md,
      right: SPACING.md,
      backgroundColor: getStatusColor(),
      paddingVertical: SPACING.xs,
      paddingHorizontal: SPACING.sm,
      borderRadius: RADIUS.md,
    },
    badgeText: {
      color: COLORS.background,
      fontSize: 11,
      fontWeight: '700',
      textAlign: 'center',
    },
    content: {
      padding: SPACING.lg,
    },
    header: {
      marginBottom: SPACING.md,
    },
    name: {
      color: COLORS.text,
      fontSize: 20,
      fontWeight: '700',
      marginBottom: SPACING.xs,
    },
    creator: {
      color: COLORS.textSecondary,
      fontSize: 13,
      fontWeight: '500',
    },
    stats: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: SPACING.lg,
      borderTopWidth: 1,
      borderBottomWidth: 1,
      borderColor: COLORS.border,
      paddingVertical: SPACING.md,
    },
    stat: {
      alignItems: 'center',
      flex: 1,
    },
    statValue: {
      color: COLORS.accent,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: SPACING.xs,
    },
    statLabel: {
      color: COLORS.textSecondary,
      fontSize: 12,
      fontWeight: '500',
    },
    footer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    participants: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.sm,
    },
    participantCount: {
      color: COLORS.textSecondary,
      fontSize: 12,
      fontWeight: '500',
    },
    ctaButton: {
      backgroundColor: COLORS.accent,
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.lg,
      borderRadius: RADIUS.md,
    },
    ctaText: {
      color: COLORS.background,
      fontWeight: '700',
      fontSize: 13,
    },
  });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <View style={styles.card}>
        <View style={styles.heroSection}>
          <Text style={styles.heroEmoji}>{challenge.image}</Text>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{getCountdownText()}</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.name}>{challenge.name}</Text>
            <Text style={styles.creator}>Created by {challenge.creatorName}</Text>
          </View>

          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>${challenge.entryFee}</Text>
              <Text style={styles.statLabel}>Entry</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>${challenge.prizePool}</Text>
              <Text style={styles.statLabel}>Pool</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{challenge.totalParticipants}</Text>
              <Text style={styles.statLabel}>Joined</Text>
            </View>
          </View>

          <View style={styles.footer}>
            <View style={styles.participants}>
              <Users size={16} color={COLORS.textSecondary} />
              <Text style={styles.participantCount}>
                {challenge.totalParticipants} people
              </Text>
            </View>
            <TouchableOpacity style={styles.ctaButton} onPress={onPress}>
              <Text style={styles.ctaText}>JOIN →</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
