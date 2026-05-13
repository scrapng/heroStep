import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Search } from 'lucide-react-native';
import { Challenge } from '@/types';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';
import { ChallengeCard } from '@/components/ChallengeCard';
import { challengeAPI } from '@/services/api';
import { useChallengeStore } from '@/store';

export default function DiscoverScreen() {
  const router = useRouter();
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [filteredChallenges, setFilteredChallenges] = useState<Challenge[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'upcoming' | 'active'>('all');

  const { setSelectedChallenge } = useChallengeStore();

  useEffect(() => {
    loadChallenges();
  }, []);

  useEffect(() => {
    let filtered = challenges;

    if (activeFilter === 'upcoming') {
      filtered = filtered.filter((c) => c.status === 'upcoming');
    } else if (activeFilter === 'active') {
      filtered = filtered.filter((c) => c.status === 'active');
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredChallenges(filtered);
  }, [challenges, searchQuery, activeFilter]);

  const loadChallenges = async () => {
    try {
      setLoading(true);
      const data = await challengeAPI.getChallenges();
      setChallenges(data);
    } catch (error) {
      console.error('Failed to load challenges:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleChallengePress = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    router.push(`/challenge-details/${challenge.id}`);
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
      fontWeight: '400',
    },
    searchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.surface,
      borderRadius: RADIUS.lg,
      paddingHorizontal: SPACING.md,
      marginHorizontal: SPACING.lg,
      marginVertical: SPACING.md,
      borderWidth: 1,
      borderColor: COLORS.border,
    },
    searchInput: {
      flex: 1,
      paddingVertical: SPACING.md,
      color: COLORS.text,
      fontSize: 16,
      marginLeft: SPACING.sm,
    },
    filterContainer: {
      flexDirection: 'row',
      paddingHorizontal: SPACING.lg,
      marginBottom: SPACING.lg,
      gap: SPACING.sm,
    },
    filterButton: {
      paddingVertical: SPACING.sm,
      paddingHorizontal: SPACING.md,
      borderRadius: RADIUS.full,
      borderWidth: 1,
    },
    filterButtonActive: {
      backgroundColor: COLORS.accent,
      borderColor: COLORS.accent,
    },
    filterButtonInactive: {
      backgroundColor: COLORS.surface,
      borderColor: COLORS.border,
    },
    filterText: {
      fontSize: 12,
      fontWeight: '600',
    },
    section: {
      marginBottom: SPACING.lg,
    },
    sectionTitle: {
      color: COLORS.text,
      fontSize: 16,
      fontWeight: '700',
      paddingHorizontal: SPACING.lg,
      marginBottom: SPACING.md,
    },
    content: {
      flex: 1,
    },
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: SPACING.lg,
    },
    emptyText: {
      color: COLORS.textSecondary,
      fontSize: 16,
      textAlign: 'center',
    },
  });

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Discover</Text>
        <Text style={styles.subtitle}>Browse and join challenges</Text>
      </View>

      <View style={styles.searchContainer}>
        <Search size={20} color={COLORS.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search challenges..."
          placeholderTextColor={COLORS.textTertiary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <View style={styles.filterContainer}>
        {(['all', 'upcoming', 'active'] as const).map((filter) => (
          <View
            key={filter}
            style={[
              styles.filterButton,
              activeFilter === filter ? styles.filterButtonActive : styles.filterButtonInactive,
            ]}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    activeFilter === filter ? COLORS.background : COLORS.textSecondary,
                },
              ]}
              onPress={() => setActiveFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Text>
          </View>
        ))}
      </View>

      {loading ? (
        <View style={styles.emptyContainer}>
          <ActivityIndicator color={COLORS.accent} size="large" />
        </View>
      ) : filteredChallenges.length > 0 ? (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.section}>
            {filteredChallenges.map((challenge) => (
              <ChallengeCard
                key={challenge.id}
                challenge={challenge}
                onPress={() => handleChallengePress(challenge)}
              />
            ))}
          </View>
          <View style={{ height: SPACING.xxl }} />
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No challenges found matching your search.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}
