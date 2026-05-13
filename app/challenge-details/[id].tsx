import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Challenge, ChallengeParticipant } from '@/types';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { challengeAPI } from '@/services/api';
import { useChallengeStore } from '@/store';

export default function ChallengeDetailsScreen() {
  const router = useRouter();
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [participants, setParticipants] = useState<ChallengeParticipant[]>([]);
  const [loading, setLoading] = useState(true);
  const { selectedChallenge } = useChallengeStore();

  useEffect(() => {
    loadChallenge();
  }, [selectedChallenge]);

  const loadChallenge = async () => {
    try {
      setLoading(true);
      if (selectedChallenge) {
        setChallenge(selectedChallenge);
        const parts = await challengeAPI.getChallengeParticipants(selectedChallenge.id);
        setParticipants(parts);
      }
    } catch (error) {
      console.error('Failed to load challenge:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinChallenge = () => {
    if (challenge) {
      router.push(`/join-challenge/${challenge.id}`);
    }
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
      height: 200,
      backgroundColor: COLORS.surfaceLight,
      borderRadius: RADIUS.xl,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: SPACING.lg,
      fontSize: 80,
    },
    titleSection: {
      marginBottom: SPACING.lg,
    },
    title: {
      color: COLORS.text,
      fontSize: 28,
      fontWeight: '700',
      marginBottom: SPACING.sm,
    },
    creator: {
      color: COLORS.textSecondary,
      fontSize: 14,
      marginBottom: SPACING.md,
    },
    description: {
      color: COLORS.textSecondary,
      fontSize: 14,
      lineHeight: 20,
    },
    statsSection: {
      marginBottom: SPACING.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: SPACING.md,
    },
    statItem: {
      flex: 1,
      minWidth: '48%',
    },
    statLabel: {
      color: COLORS.textSecondary,
      fontSize: 12,
      fontWeight: '600',
      marginBottom: SPACING.xs,
      textTransform: 'uppercase',
    },
    statValue: {
      color: COLORS.accent,
      fontSize: 22,
      fontWeight: '700',
    },
    section: {
      marginBottom: SPACING.lg,
    },
    sectionTitle: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: '700',
      marginBottom: SPACING.md,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    ruleItem: {
      flexDirection: 'row',
      marginBottom: SPACING.md,
      gap: SPACING.md,
    },
    ruleNumber: {
      color: COLORS.accent,
      fontSize: 16,
      fontWeight: '700',
      minWidth: 20,
    },
    ruleText: {
      color: COLORS.text,
      fontSize: 14,
      flex: 1,
      lineHeight: 20,
    },
    participantsPreview: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: SPACING.md,
    },
    avatars: {
      flexDirection: 'row',
      marginRight: SPACING.md,
    },
    avatar: {
      width: 36,
      height: 36,
      borderRadius: RADIUS.full,
      backgroundColor: COLORS.accent,
      justifyContent: 'center',
      alignItems: 'center',
      marginLeft: -12,
      fontSize: 16,
      borderWidth: 2,
      borderColor: COLORS.surface,
    },
    participantText: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: '600',
    },
    participantCount: {
      color: COLORS.textSecondary,
      fontSize: 13,
    },
    ctaButton: {
      marginBottom: SPACING.xxl,
    },
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });

  if (loading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator color={COLORS.accent} size="large" />
      </View>
    );
  }

  if (!challenge) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
            <ChevronLeft size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Challenge Details</Text>
          <View style={{ width: 40 }} />
        </View>
        <View style={styles.loadingContainer}>
          <Text style={{ color: COLORS.textSecondary }}>Challenge not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Challenge Details</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.heroSection}>
          <Text>{challenge.image}</Text>
        </View>

        <View style={styles.titleSection}>
          <Text style={styles.title}>{challenge.name}</Text>
          <Text style={styles.creator}>Created by {challenge.creatorName}</Text>
          <Text style={styles.description}>{challenge.description}</Text>
        </View>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Challenge Details</Text>
          <View style={styles.statsGrid}>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statLabel}>Daily Target</Text>
              <Text style={styles.statValue}>{challenge.dailyStepTarget.toLocaleString()}</Text>
            </Card>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statValue}>{challenge.durationDays}d</Text>
            </Card>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statLabel}>Entry Fee</Text>
              <Text style={styles.statValue}>${challenge.entryFee}</Text>
            </Card>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statLabel}>Prize Pool</Text>
              <Text style={styles.statValue}>${challenge.prizePool}</Text>
            </Card>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>How It Works</Text>
          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>1</Text>
            <Text style={styles.ruleText}>Pay ${challenge.entryFee} entry fee to join</Text>
          </View>
          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>2</Text>
            <Text style={styles.ruleText}>
              Complete {challenge.dailyStepTarget.toLocaleString()} steps every day
            </Text>
          </View>
          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>3</Text>
            <Text style={styles.ruleText}>
              Finish all {challenge.durationDays} days to qualify for the prize pool
            </Text>
          </View>
          <View style={styles.ruleItem}>
            <Text style={styles.ruleNumber}>4</Text>
            <Text style={styles.ruleText}>
              Split the pool with other winners. Non-finishers lose their entry fee
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Participants ({challenge.totalParticipants})</Text>
          <Card padding="md">
            <View style={styles.participantsPreview}>
              <View style={styles.avatars}>
                {participants.slice(0, 3).map((p, idx) => (
                  <View key={p.id} style={styles.avatar}>
                    <Text>{p.userAvatar || '👤'}</Text>
                  </View>
                ))}
              </View>
              <View>
                <Text style={styles.participantText}>
                  {challenge.totalParticipants} people joined
                </Text>
                <Text style={styles.participantCount}>You can still join!</Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.ctaButton}>
          <Button title="Join Challenge →" onPress={handleJoinChallenge} size="lg" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
