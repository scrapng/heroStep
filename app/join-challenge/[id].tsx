import React, { useState } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Check, AlertCircle } from 'lucide-react-native';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { challengeAPI, walletAPI } from '@/services/api';
import { useChallengeStore, useUserStore } from '@/store';

export default function JoinChallengeScreen() {
  const router = useRouter();
  const { selectedChallenge } = useChallengeStore();
  const { wallet, setWallet } = useUserStore();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'confirm' | 'payment' | 'success'>('confirm');

  const challenge = selectedChallenge;

  const handleJoin = async () => {
    if (!challenge || !wallet) return;

    if (wallet.balance < challenge.entryFee) {
      Alert.alert('Insufficient Balance', `You need $${challenge.entryFee} to join this challenge.`);
      return;
    }

    try {
      setLoading(true);
      await challengeAPI.joinChallenge(challenge.id, 'user-1');
      const updatedWallet = await walletAPI.deductFee('user-1', challenge.entryFee);
      setWallet(updatedWallet);
      setStep('success');
    } catch (error) {
      Alert.alert('Error', 'Failed to join challenge. Please try again.');
      console.error('Join challenge error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleContinue = () => {
    if (step === 'confirm') {
      setStep('payment');
    }
  };

  const handleSuccess = () => {
    router.push('/(tabs)/active');
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: SPACING.lg,
      paddingTop: SPACING.lg,
      paddingBottom: SPACING.md,
    },
    backButton: {
      width: 40,
      height: 40,
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTitle: {
      color: COLORS.text,
      fontSize: 18,
      fontWeight: '700',
    },
    content: {
      flex: 1,
      paddingHorizontal: SPACING.lg,
    },
    heroSection: {
      height: 150,
      backgroundColor: COLORS.surfaceLight,
      borderRadius: RADIUS.xl,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: SPACING.lg,
      fontSize: 60,
    },
    stepIndicator: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: SPACING.md,
      marginBottom: SPACING.xl,
    },
    stepDot: {
      width: 30,
      height: 30,
      borderRadius: RADIUS.full,
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 12,
      fontWeight: '700',
    },
    stepDotActive: {
      backgroundColor: COLORS.accent,
      color: COLORS.background,
    },
    stepDotInactive: {
      backgroundColor: COLORS.surfaceLight,
      color: COLORS.textSecondary,
    },
    title: {
      color: COLORS.text,
      fontSize: 24,
      fontWeight: '700',
      marginBottom: SPACING.md,
    },
    subtitle: {
      color: COLORS.textSecondary,
      fontSize: 14,
      lineHeight: 20,
      marginBottom: SPACING.lg,
    },
    infoBox: {
      marginBottom: SPACING.lg,
      paddingHorizontal: SPACING.md,
      flexDirection: 'row',
      gap: SPACING.md,
    },
    infoIcon: {
      marginTop: 2,
    },
    infoText: {
      color: COLORS.textSecondary,
      fontSize: 13,
      flex: 1,
      lineHeight: 18,
    },
    summarySection: {
      marginBottom: SPACING.lg,
    },
    summaryTitle: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: '700',
      marginBottom: SPACING.md,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    summaryItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
    },
    summaryLabel: {
      color: COLORS.textSecondary,
      fontSize: 13,
    },
    summaryValue: {
      color: COLORS.text,
      fontSize: 15,
      fontWeight: '600',
    },
    summaryTotal: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      marginTop: SPACING.md,
    },
    summaryTotalLabel: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: '700',
    },
    summaryTotalValue: {
      color: COLORS.accent,
      fontSize: 24,
      fontWeight: '700',
    },
    successIcon: {
      marginBottom: SPACING.lg,
    },
    successMessage: {
      color: COLORS.success,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: SPACING.md,
      textAlign: 'center',
    },
    confirmMessage: {
      color: COLORS.textSecondary,
      fontSize: 14,
      textAlign: 'center',
      lineHeight: 20,
    },
    slider: {
      marginVertical: SPACING.lg,
      paddingVertical: SPACING.lg,
      backgroundColor: COLORS.surface,
      borderRadius: RADIUS.lg,
      borderWidth: 1,
      borderColor: COLORS.border,
      justifyContent: 'center',
      alignItems: 'center',
    },
    sliderText: {
      color: COLORS.textSecondary,
      fontSize: 14,
      fontWeight: '600',
    },
    sliderHint: {
      color: COLORS.textTertiary,
      fontSize: 12,
      marginTop: SPACING.sm,
    },
    balanceWarning: {
      flexDirection: 'row',
      gap: SPACING.md,
      marginBottom: SPACING.lg,
    },
    warningText: {
      color: COLORS.warning,
      fontSize: 13,
      flex: 1,
      lineHeight: 18,
    },
    buttons: {
      gap: SPACING.md,
      marginBottom: SPACING.xxl,
    },
  });

  if (!challenge) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Join Challenge</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: COLORS.textSecondary }}>Challenge not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  const insufficientBalance = wallet && wallet.balance < challenge.entryFee;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Join Challenge</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text>{challenge.image}</Text>
        </View>

        <View style={styles.stepIndicator}>
          <View style={[styles.stepDot, step === 'confirm' || step === 'payment' || step === 'success' ? styles.stepDotActive : styles.stepDotInactive]}>
            <Text>1</Text>
          </View>
          <View style={[styles.stepDot, step === 'payment' || step === 'success' ? styles.stepDotActive : styles.stepDotInactive]}>
            <Text>2</Text>
          </View>
          <View style={[styles.stepDot, step === 'success' ? styles.stepDotActive : styles.stepDotInactive]}>
            <Text>✓</Text>
          </View>
        </View>

        {step === 'confirm' && (
          <>
            <Text style={styles.title}>{challenge.name}</Text>
            <Text style={styles.subtitle}>
              You&apos;re about to join this step challenge. Complete {challenge.dailyStepTarget.toLocaleString()} steps daily for {challenge.durationDays} days to qualify for the prize pool.
            </Text>

            <View style={styles.infoBox}>
              <AlertCircle size={20} color={COLORS.info} style={styles.infoIcon} />
              <Text style={styles.infoText}>
                Your entry fee of ${challenge.entryFee} will be deducted from your wallet.
              </Text>
            </View>

            {insufficientBalance && (
              <View style={styles.balanceWarning}>
                <AlertCircle size={20} color={COLORS.warning} />
                <Text style={styles.warningText}>
                  Your balance is insufficient. You need ${challenge.entryFee} but have ${wallet?.balance || 0}.
                </Text>
              </View>
            )}

            <View style={styles.buttons}>
              <Button
                title="Review Summary →"
                onPress={handleContinue}
                size="lg"
                disabled={insufficientBalance}
              />
              <Button title="Cancel" onPress={() => router.back()} variant="secondary" size="lg" />
            </View>
          </>
        )}

        {step === 'payment' && (
          <>
            <Text style={styles.title}>Confirm Payment</Text>
            <Text style={styles.subtitle}>Review your challenge entry details before confirming.</Text>

            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Order Summary</Text>
              <Card padding="lg">
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Challenge</Text>
                  <Text style={styles.summaryValue}>{challenge.name}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Duration</Text>
                  <Text style={styles.summaryValue}>{challenge.durationDays} days</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Daily Goal</Text>
                  <Text style={styles.summaryValue}>
                    {challenge.dailyStepTarget.toLocaleString()} steps
                  </Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Entry Fee</Text>
                  <Text style={styles.summaryValue}>${challenge.entryFee}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Prize Pool</Text>
                  <Text style={styles.summaryValue}>${challenge.prizePool}</Text>
                </View>

                <View style={styles.summaryTotal}>
                  <Text style={styles.summaryTotalLabel}>Total Cost</Text>
                  <Text style={styles.summaryTotalValue}>${challenge.entryFee}</Text>
                </View>
              </Card>
            </View>

            <View style={styles.summarySection}>
              <Text style={styles.summaryTitle}>Your Wallet</Text>
              <Card padding="lg">
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>Current Balance</Text>
                  <Text style={styles.summaryValue}>${wallet?.balance || 0}</Text>
                </View>
                <View style={styles.summaryItem}>
                  <Text style={styles.summaryLabel}>After Payment</Text>
                  <Text style={[styles.summaryValue, { color: COLORS.accent }]}>
                    ${(wallet?.balance || 0) - challenge.entryFee}
                  </Text>
                </View>
              </Card>
            </View>

            <View style={styles.slider}>
              <Text style={styles.sliderText}>Slide to Confirm Join</Text>
              <Text style={styles.sliderHint}>← Swipe right →</Text>
            </View>

            <View style={styles.buttons}>
              <Button
                title="🎯 Join Challenge"
                onPress={handleJoin}
                loading={loading}
                size="lg"
              />
              <Button
                title="Back"
                onPress={() => setStep('confirm')}
                variant="secondary"
                size="lg"
                disabled={loading}
              />
            </View>
          </>
        )}

        {step === 'success' && (
          <>
            <View style={styles.successIcon}>
              <Card padding="xl" style={{ alignItems: 'center' }}>
                <Check size={60} color={COLORS.success} />
              </Card>
            </View>

            <Text style={styles.title}>You&apos;re All Set!</Text>
            <Text style={styles.successMessage}>Challenge joined successfully</Text>

            <Card padding="lg" style={{ marginVertical: SPACING.lg }}>
              <Text style={styles.confirmMessage}>
                You&apos;ve successfully joined {challenge.name}! {'\n\n'} We&apos;ll notify you when the challenge begins. Get ready to step!
              </Text>
            </Card>

            <View style={styles.buttons}>
              <Button
                title="Go to Active Challenges"
                onPress={handleSuccess}
                size="lg"
              />
            </View>
          </>
        )}

        <View style={{ height: SPACING.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}
