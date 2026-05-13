import { create } from 'zustand';
import { Challenge, ChallengeParticipant, User, Wallet, ChallengeState, UserState, ParticipantState } from '../types';

export const useChallengeStore = create<ChallengeState>((set) => ({
  challenges: [],
  selectedChallenge: null,
  loading: false,
  error: null,
  setChallenges: (challenges) => set({ challenges }),
  setSelectedChallenge: (challenge) => set({ selectedChallenge: challenge }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
}));

export const useUserStore = create<UserState>((set) => ({
  user: null,
  wallet: null,
  loading: false,
  setUser: (user) => set({ user }),
  setWallet: (wallet) => set({ wallet }),
  setLoading: (loading) => set({ loading }),
}));

export const useParticipantStore = create<ParticipantState>((set) => ({
  participants: [],
  userParticipants: [],
  setParticipants: (participants) => set({ participants }),
  setUserParticipants: (participants) => set({ userParticipants: participants }),
}));
