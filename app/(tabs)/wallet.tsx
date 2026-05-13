import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { ArrowUp, ArrowDown } from 'lucide-react-native';
import { Wallet } from '@/types';
import { COLORS, SPACING } from '@/constants/theme';
import { Card } from '@/components/Card';
import { userAPI } from '@/services/api';

export default function WalletScreen() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    try {
      setLoading(true);
      const data = await userAPI.getWallet();
      setWallet(data);
    } catch (error) {
      console.error('Failed to load wallet:', error);
    } finally {
      setLoading(false);
    }
  };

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
    balanceCard: {
      marginBottom: SPACING.lg,
      paddingVertical: SPACING.xl,
      alignItems: 'center',
    },
    balanceLabel: {
      color: COLORS.textSecondary,
      fontSize: 14,
      fontWeight: '500',
      marginBottom: SPACING.sm,
    },
    balance: {
      color: COLORS.accent,
      fontSize: 48,
      fontWeight: '700',
      marginBottom: SPACING.lg,
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: SPACING.md,
      marginBottom: SPACING.lg,
    },
    statCard: {
      flex: 1,
    },
    statIcon: {
      marginBottom: SPACING.sm,
    },
    statValue: {
      color: COLORS.text,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: SPACING.xs,
    },
    statLabel: {
      color: COLORS.textSecondary,
      fontSize: 12,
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
    transaction: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: SPACING.md,
      paddingBottom: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
    },
    transactionInfo: {
      flex: 1,
    },
    transactionType: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: '600',
      marginBottom: SPACING.xs,
    },
    transactionDate: {
      color: COLORS.textSecondary,
      fontSize: 12,
    },
    transactionAmount: {
      fontSize: 16,
      fontWeight: '700',
    },
  });

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator color={COLORS.accent} size="large" />
      </View>
    );
  }

  const mockTransactions = [
    {
      id: '1',
      type: 'Fee Deducted',
      date: 'May 10, 2026',
      amount: -20,
      isDebit: true,
    },
    {
      id: '2',
      type: 'Challenge Reward',
      date: 'May 8, 2026',
      amount: 45,
      isDebit: false,
    },
    {
      id: '3',
      type: 'Challenge Entry',
      date: 'May 5, 2026',
      amount: -15,
      isDebit: true,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallet</Text>
        <Text style={styles.subtitle}>Manage your balance</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.balanceCard} padding="lg">
          <Text style={styles.balanceLabel}>Available Balance</Text>
          <Text style={styles.balance}>${wallet?.balance || 0}</Text>
        </Card>

        <View style={styles.statsContainer}>
          <Card style={styles.statCard} padding="md">
            <View style={styles.statIcon}>
              <ArrowUp size={20} color={COLORS.success} />
            </View>
            <Text style={styles.statValue}>${wallet?.totalEarned || 0}</Text>
            <Text style={styles.statLabel}>Total Earned</Text>
          </Card>

          <Card style={styles.statCard} padding="md">
            <View style={styles.statIcon}>
              <ArrowDown size={20} color={COLORS.error} />
            </View>
            <Text style={styles.statValue}>${wallet?.totalSpent || 0}</Text>
            <Text style={styles.statLabel}>Total Spent</Text>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          {mockTransactions.map((tx) => (
            <View key={tx.id} style={styles.transaction}>
              <View style={styles.transactionInfo}>
                <Text style={styles.transactionType}>{tx.type}</Text>
                <Text style={styles.transactionDate}>{tx.date}</Text>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  { color: tx.isDebit ? COLORS.error : COLORS.success },
                ]}
              >
                {tx.isDebit ? '-' : '+'}${Math.abs(tx.amount)}
              </Text>
            </View>
          ))}
        </View>

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
