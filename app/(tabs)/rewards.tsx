import React from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS, SPACING } from '@/constants/theme';
import { Card } from '@/components/Card';

export default function RewardsScreen() {
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    header: {
      paddingHorizontal: SPACING.lg,
      paddingTop: SPACING.lg,
      paddingBottom: SPACING.md,
    },
    title: {
      color: COLORS.text,
      fontSize: 28,
      fontWeight: '700',
      marginBottom: SPACING.sm,
    },
    subtitle: {
      color: COLORS.textSecondary,
      fontSize: 14,
    },
    content: {
      flex: 1,
      paddingHorizontal: SPACING.lg,
    },
    totalCard: {
      marginBottom: SPACING.lg,
      backgroundColor: 'linear-gradient(135deg, #FFB84D 0%, #E6A540 100%)',
    },
    totalValue: {
      color: COLORS.background,
      fontSize: 40,
      fontWeight: '700',
      marginBottom: SPACING.sm,
    },
    totalLabel: {
      color: COLORS.background,
      fontSize: 14,
      fontWeight: '500',
      opacity: 0.9,
    },
    section: {
      marginBottom: SPACING.lg,
    },
    sectionTitle: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: '700',
      marginBottom: SPACING.md,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    rewardCard: {
      marginBottom: SPACING.md,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    rewardInfo: {
      flex: 1,
    },
    rewardChallenge: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: '600',
      marginBottom: SPACING.xs,
    },
    rewardStatus: {
      color: COLORS.textSecondary,
      fontSize: 13,
    },
    rewardAmount: {
      color: COLORS.accent,
      fontSize: 18,
      fontWeight: '700',
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyIcon: {
      marginBottom: SPACING.lg,
    },
    emptyText: {
      color: COLORS.textSecondary,
      fontSize: 16,
      textAlign: 'center',
    },
  });

  const mockRewards = [
    { id: '1', challenge: 'Cash Club', status: 'Pending', amount: 120 },
    { id: '2', challenge: 'Morning Marathon', status: 'Claimed', amount: 45 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Rewards</Text>
        <Text style={styles.subtitle}>Your earnings and prizes</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.totalCard} padding="lg">
          <Text style={styles.totalValue}>$165</Text>
          <Text style={styles.totalLabel}>Total Earned</Text>
        </Card>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pending Rewards</Text>
          {mockRewards
            .filter((r) => r.status === 'Pending')
            .map((reward) => (
              <Card key={reward.id} style={styles.rewardCard} padding="md">
                <View style={styles.rewardInfo}>
                  <Text style={styles.rewardChallenge}>{reward.challenge}</Text>
                  <Text style={styles.rewardStatus}>{reward.status}</Text>
                </View>
                <Text style={styles.rewardAmount}>+${reward.amount}</Text>
              </Card>
            ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Claimed Rewards</Text>
          {mockRewards
            .filter((r) => r.status === 'Claimed')
            .map((reward) => (
              <Card key={reward.id} style={styles.rewardCard} padding="md">
                <View style={styles.rewardInfo}>
                  <Text style={styles.rewardChallenge}>{reward.challenge}</Text>
                  <Text style={styles.rewardStatus}>{reward.status}</Text>
                </View>
                <Text style={styles.rewardAmount}>+${reward.amount}</Text>
              </Card>
            ))}
        </View>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
