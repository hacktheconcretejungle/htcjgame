export interface UserState {
  // Identity
  username: string;
  builderHandle?: string; // e.g. "CryptoArchitect"
  role: 'BUILDER' | 'INVESTOR' | 'CREATOR' | 'SPONSOR';
  city: string;
  country: string;
  language: string;
  hasCompletedOnboarding: boolean;
  
  // Economy
  points: number; // $JUNGLE
  cash: number; // USD (Simulated or Real)
  energy: number;
  maxEnergy: number;
  passiveIncomeRate: number; // Points per hour
  
  // Game State
  level: number;
  streak: number;
  joinedDate: number;
  
  // Inventory & Stats
  referralCode: string;
  referrals: number;
  completedMissions: string[];
  purchasedItemIds: string[];
  
  // Trust & Reputation
  briScore: number; // Builder Reputation Index
  capitalTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'UNICORN';
  isVerified: boolean;
  
  // Assets
  nodesOwned: number;
  nodeLevel: number;

  // Logic Support
  verifiedProtocols: number;
  referralQualityScore: number;
  devpostSubmissions: number;
  githubVerifiedActivity: number;
  vault?: {
    stakedAmount: number;
    multiplier: number;
  };
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  reward: number;
  briReward: number;
  type: 'DAILY' | 'UNICORN_PATH' | 'FINANCIAL' | 'CAPITAL' | 'TOOLS' | 'PARTNER';
  difficulty: 'ROOKIE' | 'BUILDER' | 'FOUNDER' | 'UNICORN';
  link?: string;
  verification?: 'AUTO' | 'LINK' | 'MANUAL';
  tags?: string[];
}

export interface ExchangeItem {
  id: string;
  type: 'TEMPLATE' | 'SERVICE' | 'ASSET' | 'COURSE';
  title: string;
  seller: string;
  price: number;
  rating: number;
  image?: string;
}

export interface Bounty {
  id: string;
  sponsor: string;
  title: string;
  description: string;
  rewardJungle: number;
  rewardCash?: string;
  deadline: string;
  link: string;
}

export interface CapitalProject {
  id: string;
  name: string;
  industry: string;
  valuation: string;
  equityAvailable: string;
  minCheck: number; // In $JUNGLE
  riskRating: 'A' | 'B' | 'C' | 'D';
  description: string;
  raised: number; // $Amount or $Jungle equivalent
  target: number;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  location: string;
  score: number;
  isVerified: boolean;
  isCapitalQualified: boolean;
}

export const INITIAL_STATE: UserState = {
  username: "",
  role: 'BUILDER',
  city: "Global",
  country: "Earth",
  language: "en",
  hasCompletedOnboarding: false,
  points: 0,
  cash: 0,
  energy: 100,
  maxEnergy: 100,
  passiveIncomeRate: 0,
  level: 1,
  streak: 1,
  joinedDate: Date.now(),
  referralCode: "",
  referrals: 0,
  completedMissions: [],
  purchasedItemIds: [],
  briScore: 100,
  capitalTier: 'BRONZE',
  isVerified: false,
  nodesOwned: 1,
  nodeLevel: 1,
  verifiedProtocols: 0,
  referralQualityScore: 0,
  devpostSubmissions: 0,
  githubVerifiedActivity: 0
};