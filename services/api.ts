import { Challenge, ChallengeParticipant, User, Wallet, DailyCheckin } from '../types';
import {
  mockChallenges,
  mockCurrentUser,
  mockWallet,
  mockParticipants,
  mockChallengeParticipants,
} from './mockData';

// Simulated delay for realistic API behavior
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const challengeAPI = {
  async getChallenges(): Promise<Challenge[]> {
    await delay(500);
    return mockChallenges;
  },

  async getChallengeById(id: string): Promise<Challenge | null> {
    await delay(300);
    return mockChallenges.find((c) => c.id === id) || null;
  },

  async getUpcomingChallenges(): Promise<Challenge[]> {
    await delay(500);
    return mockChallenges.filter((c) => c.status === 'upcoming');
  },

  async getActiveChallenges(): Promise<Challenge[]> {
    await delay(500);
    return mockChallenges.filter((c) => c.status === 'active');
  },

  async searchChallenges(query: string): Promise<Challenge[]> {
    await delay(500);
    const lower = query.toLowerCase();
    return mockChallenges.filter(
      (c) =>
        c.name.toLowerCase().includes(lower) ||
        c.description.toLowerCase().includes(lower)
    );
  },

  async getChallengeParticipants(challengeId: string): Promise<ChallengeParticipant[]> {
    await delay(400);
    return mockParticipants.filter((p) => p.challengeId === challengeId);
  },

  async joinChallenge(
    challengeId: string,
    userId: string
  ): Promise<ChallengeParticipant> {
    await delay(600);
    const challenge = mockChallenges.find((c) => c.id === challengeId);
    if (!challenge) throw new Error('Challenge not found');

    const newParticipant: ChallengeParticipant = {
      id: `p-${Date.now()}`,
      challengeId,
      userId,
      userName: mockCurrentUser.name,
      userAvatar: mockCurrentUser.avatar,
      joinedAt: new Date(),
      status: 'active',
      totalSteps: 0,
      daysCompleted: 0,
    };

    mockParticipants.push(newParticipant);
    challenge.totalParticipants += 1;
    challenge.prizePool += challenge.entryFee;

    return newParticipant;
  },
};

export const userAPI = {
  async getCurrentUser(): Promise<User> {
    await delay(300);
    return mockCurrentUser;
  },

  async getWallet(): Promise<Wallet> {
    await delay(300);
    return mockWallet;
  },

  async getUserChallenges(userId: string): Promise<ChallengeParticipant[]> {
    await delay(400);
    return mockChallengeParticipants;
  },

  async getProfile(userId: string): Promise<User | null> {
    await delay(300);
    return mockCurrentUser.id === userId ? mockCurrentUser : null;
  },
};

export const stepAPI = {
  async recordSteps(
    participantId: string,
    day: number,
    steps: number
  ): Promise<DailyCheckin> {
    await delay(300);
    return {
      id: `checkin-${Date.now()}`,
      challengeParticipantId: participantId,
      day,
      steps,
      completed: steps >= 10000,
      checkinDate: new Date(),
    };
  },

  async getDailyCheckins(
    participantId: string
  ): Promise<DailyCheckin[]> {
    await delay(300);
    return [];
  },

  // Mock step data generator for MVP
  async generateMockSteps(min: number = 5000, max: number = 15000): Promise<number> {
    await delay(100);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },
};

export const walletAPI = {
  async deductFee(userId: string, amount: number): Promise<Wallet> {
    await delay(300);
    mockWallet.balance -= amount;
    mockWallet.totalSpent += amount;
    return mockWallet;
  },

  async addReward(userId: string, amount: number): Promise<Wallet> {
    await delay(300);
    mockWallet.balance += amount;
    mockWallet.totalEarned += amount;
    return mockWallet;
  },

  async getTransactionHistory(userId: string): Promise<any[]> {
    await delay(400);
    return [];
  },
};
