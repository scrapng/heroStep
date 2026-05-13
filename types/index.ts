// User & Auth
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  createdAt: Date;
}

// Wallet
export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  totalEarned: number;
  totalSpent: number;
}

// Challenge
export interface Challenge {
  id: string;
  name: string;
  description: string;
  creatorId: string;
  creatorName: string;
  creatorAvatar?: string;
  image: string;
  startDate: Date;
  endDate: Date;
  dailyStepTarget: number;
  durationDays: number;
  entryFee: number;
  prizePool: number;
  totalParticipants: number;
  status: 'upcoming' | 'active' | 'completed';
  difficulty?: 'easy' | 'medium' | 'hard';
}

// Challenge Participant
export interface ChallengeParticipant {
  id: string;
  challengeId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  joinedAt: Date;
  status: 'active' | 'failed' | 'completed';
  totalSteps: number;
  daysCompleted: number;
  earnedReward?: number;
}

// Daily Checkin
export interface DailyCheckin {
  id: string;
  challengeParticipantId: string;
  day: number;
  steps: number;
  completed: boolean;
  checkinDate: Date;
}

// Transaction
export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'fee' | 'reward';
  amount: number;
  challengeId?: string;
  description: string;
  createdAt: Date;
}

// Reward
export interface Reward {
  id: string;
  challengeId: string;
  userId: string;
  amount: number;
  status: 'pending' | 'claimed' | 'distributed';
  createdAt: Date;
}

// Notification
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'challenge' | 'reward' | 'reminder';
  challengeId?: string;
  read: boolean;
  createdAt: Date;
}

// API Responses
export interface APIResponse<T> {
  data: T;
  error?: string;
  message?: string;
}

// Store Types
export interface ChallengeState {
  challenges: Challenge[];
  selectedChallenge: Challenge | null;
  loading: boolean;
  error: string | null;
  setChallenges: (challenges: Challenge[]) => void;
  setSelectedChallenge: (challenge: Challenge | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export interface UserState {
  user: User | null;
  wallet: Wallet | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setWallet: (wallet: Wallet | null) => void;
  setLoading: (loading: boolean) => void;
}

export interface ParticipantState {
  participants: ChallengeParticipant[];
  userParticipants: ChallengeParticipant[];
  setParticipants: (participants: ChallengeParticipant[]) => void;
  setUserParticipants: (participants: ChallengeParticipant[]) => void;
}
