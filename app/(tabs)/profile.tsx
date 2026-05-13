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
import { User } from '@/types';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';
import { Card } from '@/components/Card';
import { Button } from '@/components/Button';
import { userAPI } from '@/services/api';

export default function ProfileScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await userAPI.getCurrentUser();
      setUser(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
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
    profileCard: {
      marginBottom: SPACING.lg,
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.lg,
    },
    avatar: {
      width: 80,
      height: 80,
      borderRadius: RADIUS.full,
      backgroundColor: COLORS.accent,
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: 40,
    },
    profileInfo: {
      flex: 1,
    },
    name: {
      color: COLORS.text,
      fontSize: 20,
      fontWeight: '700',
      marginBottom: SPACING.xs,
    },
    email: {
      color: COLORS.textSecondary,
      fontSize: 13,
    },
    statsSection: {
      marginBottom: SPACING.lg,
    },
    statsGrid: {
      flexDirection: 'row',
      gap: SPACING.md,
      marginTop: SPACING.md,
    },
    statItem: {
      flex: 1,
    },
    statValue: {
      color: COLORS.accent,
      fontSize: 24,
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
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: SPACING.md,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.border,
    },
    settingLabel: {
      color: COLORS.text,
      fontSize: 14,
      fontWeight: '500',
    },
    settingValue: {
      color: COLORS.textSecondary,
      fontSize: 12,
    },
    buttons: {
      gap: SPACING.md,
      marginBottom: SPACING.xxl,
    },
  });

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator color={COLORS.accent} size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Manage your account</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.profileCard} padding="lg">
          <View style={styles.avatar}>
            <Text>{user?.avatar || '👤'}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>
        </Card>

        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Stats</Text>
          <View style={styles.statsGrid}>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statValue}>5</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </Card>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statValue}>2</Text>
              <Text style={styles.statLabel}>Active</Text>
            </Card>
            <Card style={styles.statItem} padding="md">
              <Text style={styles.statValue}>$165</Text>
              <Text style={styles.statLabel}>Earned</Text>
            </Card>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Notifications</Text>
            <Text style={styles.settingValue}>Enabled</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.settingItem}>
            <Text style={styles.settingLabel}>Privacy</Text>
            <Text style={styles.settingValue}>Public</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.settingItem, { borderBottomWidth: 0 }]}>
            <Text style={styles.settingLabel}>Theme</Text>
            <Text style={styles.settingValue}>Dark</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.buttons}>
          <Button
            title="⚙️ Settings"
            onPress={() => {}}
            variant="secondary"
            size="md"
          />
          <Button
            title="🚪 Logout"
            onPress={() => {}}
            variant="danger"
            size="md"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
