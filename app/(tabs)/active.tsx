import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { Zap } from 'lucide-react-native';
import { ChallengeParticipant } from '@/types';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';
import { Card } from '@/components/Card';
import { userAPI, stepAPI } from '@/services/api';
import { mockChallenges } from '@/services/mockData';

export default function ActiveScreen() {
  const [participants, setParticipants] = useState<ChallengeParticipant[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadActiveParticipants();
  }, []);

  const loadActiveParticipants = async () => {
    try {
      setLoading(true);
      const data = await userAPI.getUserChallenges('user-1');
      setParticipants(data);
    } catch (error) {
      console.error('Failed to load active challenges:', error);
    } finally {
      setLoading(false);
    }
  };

  const getChallengeName = (participantId: string) => {
    const participant = participants.find((p) => p.id === participantId);
    if (!participant) return '';
    const challenge = mockChallenges.find((c) => c.id === participant.challengeId);
    return challenge?.name || '';
  };

  const handleSyncSteps = async (participantId: string) => {
    try {
      const steps = await stepAPI.generateMockSteps();
      alert(`Synced ${steps} steps!`);
    } catch (error) {
      console.error('Failed to sync steps:', error);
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
    participantCard: {
      marginBottom: SPACING.lg,
    },
    challengeName: {
      color: COLORS.text,
      fontSize: 18,
      fontWeight: '700',
      marginBottom: SPACING.md,
    },
    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: SPACING.md,
      paddingBottom: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
    },
    statItem: {
      flex: 1,
      alignItems: 'center',
    },
    statValue: {
      color: COLORS.accent,
      fontSize: 20,
      fontWeight: '700',
      marginBottom: SPACING.xs,
    },
    statLabel: {
      color: COLORS.textSecondary,
      fontSize: 12,
    },
    progressBar: {
      height: 8,
      backgroundColor: COLORS.surfaceLight,
      borderRadius: RADIUS.full,
      overflow: 'hidden',
      marginBottom: SPACING.md,
    },
    progressFill: {
      height: '100%',
      backgroundColor: COLORS.onTrack,
      borderRadius: RADIUS.full,
    },
    progressText: {
      color: COLORS.textSecondary,
      fontSize: 12,
      marginBottom: SPACING.md,
    },
    button: {
      backgroundColor: COLORS.accent,
      paddingVertical: SPACING.md,
      paddingHorizontal: SPACING.lg,
      borderRadius: RADIUS.lg,
      justifyContent: 'center',
      alignItems: 'center',
    },
    buttonText: {
      color: COLORS.background,
      fontWeight: '700',
      fontSize: 14,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyText: {
      color: COLORS.textSecondary,
      fontSize: 16,
      textAlign: 'center',
    },
  });

  if (loading) {
    return (
      <View style={[styles.container, styles.emptyContainer]}>
        <ActivityIndicator color={COLORS.accent} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Active</Text>
        <Text style={styles.subtitle}>Your ongoing challenges</Text>
      </View>

      {participants.length > 0 ? (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {participants.map((participant) => (
            <Card key={participant.id} style={styles.participantCard} padding="lg">
              <Text style={styles.challengeName}>{getChallengeName(participant.id)}</Text>

              <View style={styles.statsRow}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{participant.daysCompleted}</Text>
                  <Text style={styles.statLabel}>Days Done</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{participant.totalSteps}</Text>
                  <Text style={styles.statLabel}>Total Steps</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{Math.round((participant.daysCompleted / 5) * 100)}%</Text>
                  <Text style={styles.statLabel}>Progress</Text>
                </View>
              </View>

              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    { width: `${(participant.daysCompleted / 5) * 100}%` },
                  ]}
                />
              </View>

              <Text style={styles.progressText}>
                {5 - participant.daysCompleted} days remaining
              </Text>

              <TouchableOpacity
                style={styles.button}
                onPress={() => handleSyncSteps(participant.id)}
              >
                <Text style={styles.buttonText}>📱 Sync Steps</Text>
              </TouchableOpacity>
            </Card>
          ))}
          <View style={{ height: SPACING.xxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Zap size={48} color={COLORS.textSecondary} />
          <Text style={[styles.emptyText, { marginTop: SPACING.md }]}>
            No active challenges yet.{'\n'}Join one from Discover!
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}
