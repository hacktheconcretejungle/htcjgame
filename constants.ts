import { Mission, ExchangeItem, Bounty, CapitalProject, LeaderboardEntry } from './types';

// BRAND CONFIG
export const APP_VERSION = "OS v2.5.0 // BUILDER_NET";
export const BRAND_COLORS = {
    NEON_GREEN: '#39ff14',
    NEON_BLUE: '#00ffff',
    DARK_BG: '#050505',
    WARNING: '#ff003c'
};

// LINKS REGISTRY
export const LINKS = {
    DEVPOST: "https://hack-the-runway-htcj-sfw.devpost.com/",
    DISCORD: "https://discord.gg/D92AKYC7xn",
    EMERGENT: "https://app.emergent.sh/?via=hacktheconcretejungle",
    GITHUB: "https://github.com/HackTheConcreteJungle-Dallas",
    ELEVENLABS_GUIDE: "https://docs.google.com/document/d/1mCh5MtOzBw0aJpurQVUmIVFfPMAHW3MjNemE-LNiMto/edit?usp=sharing",
    ELEVENLABS_TUTORIAL: "https://youtu.be/S143_JtCtV8",
    ELEVENLABS_BRAND: "https://elevenlabs.io/brand",
    SFWRUNWAY: "https://sfwrunway.com",
    OMNIVERSE: "https://theomniverse.city",
    FI_APPLY_1: "https://fi.co/apply/13111/Referred%20by%203175710",
    SHOWSLINGER: "https://app.showslinger.com/v4/sfwrunway-future-of-fashi?from=%2Fpromo_widget_v3%2Fcombo_widget%3Fid%3D45887%26origin_url%3Dhttps%253A%252F%252Fsfwrunway.com%252Ftickets%253Futm_source%253Dig%2526utm_medium%253Dsocial%2526utm_content%253Dlink_in_bio%2526fbclid%253DPAdGRleAPh9qhleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA8xMjQwMjQ1NzQyODc0MTQAAacJC8Bt6Ihc0EdxTKHOpsVm9zFkMy7UR3BKQyWOnnYd8Q2I1A7Oq1B72JyP2w_aem_Wycr7HybpckS_4dj-3pKVQ%26secure_code%3D01ca56a5f0&promo_widget_v3_id=45887",
    COMMAND_CENTER: "https://htcj-neww.vercel.app/admin/ai"
};

// --- MISSIONS DATABASE ---

export const MISSIONS: Mission[] = [
    // 1. DAILY OPS
    { id: 'd1', title: 'System Handshake', description: 'Log in daily to maintain streak.', reward: 100, briReward: 5, type: 'DAILY', difficulty: 'ROOKIE', verification: 'AUTO' },
    { id: 'd2', title: 'Grid Runner', description: 'Perform 100 manual node taps.', reward: 150, briReward: 5, type: 'DAILY', difficulty: 'ROOKIE', verification: 'AUTO' },
    { id: 'd3', title: 'City Cycle Sync', description: 'Participate in the hourly City Cycle.', reward: 200, briReward: 10, type: 'DAILY', difficulty: 'BUILDER', verification: 'AUTO' },
    
    // 2. IDEA -> UNICORN PATH
    { id: 'u0', title: 'Submit to Registry', description: 'List your project on the HTCJ Registry.', reward: 1000, briReward: 100, type: 'UNICORN_PATH', difficulty: 'FOUNDER', verification: 'MANUAL', tags: ['NEW'] },
    { id: 'u1', title: 'Define the Pain', description: 'Write a 1-sentence problem statement.', reward: 500, briReward: 20, type: 'UNICORN_PATH', difficulty: 'ROOKIE', verification: 'MANUAL' },
    { id: 'u2', title: 'Market Validation', description: 'Identify 5 customer personas.', reward: 600, briReward: 25, type: 'UNICORN_PATH', difficulty: 'ROOKIE', verification: 'MANUAL' },
    { id: 'u3', title: 'MVP Blueprint', description: 'Sketch your core feature set.', reward: 800, briReward: 30, type: 'UNICORN_PATH', difficulty: 'BUILDER', verification: 'MANUAL' },
    { id: 'u4', title: 'Pitch Deck v1', description: 'Create a 10-slide deck.', reward: 1500, briReward: 50, type: 'UNICORN_PATH', difficulty: 'FOUNDER', verification: 'MANUAL' },
    { id: 'u5', title: 'Apply to Founder Institute', description: 'Submit application to FI accelerator.', reward: 5000, briReward: 200, type: 'UNICORN_PATH', difficulty: 'UNICORN', link: LINKS.FI_APPLY_1, verification: 'LINK' },

    // 3. FINANCIAL LITERACY
    { id: 'f1', title: 'Startup Taxes 101', description: 'Read the guide on LLC vs C-Corp.', reward: 300, briReward: 15, type: 'FINANCIAL', difficulty: 'ROOKIE', link: '#', verification: 'AUTO' },
    { id: 'f2', title: 'Cap Table Basics', description: 'Learn how equity dilution works.', reward: 400, briReward: 20, type: 'FINANCIAL', difficulty: 'FOUNDER', link: '#', verification: 'AUTO' },
    { id: 'f3', title: 'Burn Rate & Runway', description: 'Calculate monthly survival costs.', reward: 400, briReward: 20, type: 'FINANCIAL', difficulty: 'FOUNDER', verification: 'MANUAL' },

    // 4. CAPITAL
    { id: 'c1', title: 'SAFE Agreements', description: 'Understand YC SAFE contracts.', reward: 500, briReward: 25, type: 'CAPITAL', difficulty: 'FOUNDER', verification: 'AUTO' },
    { id: 'c2', title: 'Angel vs VC', description: 'Learn the difference in funding sources.', reward: 500, briReward: 25, type: 'CAPITAL', difficulty: 'FOUNDER', verification: 'AUTO' },

    // 5. TOOLS & SKILLS
    { id: 't1', title: 'GitHub Init', description: 'Create your first repo.', reward: 1000, briReward: 50, type: 'TOOLS', difficulty: 'BUILDER', link: LINKS.GITHUB, verification: 'LINK' },
    { id: 't2', title: 'Devpost Hack', description: 'Submit to the official hackathon.', reward: 2500, briReward: 100, type: 'TOOLS', difficulty: 'UNICORN', link: LINKS.DEVPOST, verification: 'LINK' },
    { id: 't3', title: 'Emergent Profile', description: 'Build your on-chain resume.', reward: 1000, briReward: 40, type: 'TOOLS', difficulty: 'BUILDER', link: LINKS.EMERGENT, verification: 'LINK' },
    { id: 't4', title: 'ElevenLabs Agent', description: 'Build a voice agent.', reward: 1500, briReward: 60, type: 'TOOLS', difficulty: 'BUILDER', link: LINKS.ELEVENLABS_TUTORIAL, verification: 'LINK' }
];

// --- EXCHANGE MOCK DATA ---

export const EXCHANGE_ITEMS: ExchangeItem[] = [
    { id: 'ex1', type: 'TEMPLATE', title: 'SaaS Dashboard UI', seller: 'DesignDroid', price: 1500, rating: 4.8 },
    { id: 'ex2', type: 'SERVICE', title: 'Smart Contract Audit', seller: '0xSecure', price: 50000, rating: 5.0 },
    { id: 'ex3', type: 'COURSE', title: 'Zero to One: AI Agents', seller: 'Prof_Nexus', price: 10000, rating: 4.9 },
    { id: 'ex4', type: 'ASSET', title: 'Cyberpunk Sound Pack', seller: 'AudioMancer', price: 2000, rating: 4.7 }
];

export const BOUNTIES: Bounty[] = [
    { id: 'b1', sponsor: 'SFW Runway', title: 'Event Landing Page', description: 'High conversion page for fashion show.', rewardJungle: 100000, rewardCash: '$500', deadline: '48h', link: LINKS.SFWRUNWAY },
    { id: 'b2', sponsor: 'ElevenLabs', title: 'Voice Agent Build', description: 'Best use of conversational AI.', rewardJungle: 50000, rewardCash: '$250', deadline: '72h', link: LINKS.ELEVENLABS_GUIDE },
    { id: 'b3', sponsor: 'Omniverse', title: 'Viral Loop Design', description: 'Create a referral system mechanic.', rewardJungle: 75000, deadline: '5d', link: LINKS.OMNIVERSE }
];

export const CAPITAL_PROJECTS: CapitalProject[] = [
    { id: 'cp1', name: 'NeonGrid AI', industry: 'Infrastructure', valuation: '$2M', equityAvailable: '10%', minCheck: 5000, riskRating: 'B', description: 'Decentralized traffic control systems.', raised: 150000, target: 200000 },
    { id: 'cp2', name: 'FashionXR', industry: 'Consumer', valuation: '$800k', equityAvailable: '15%', minCheck: 1000, riskRating: 'A', description: 'AR wearables for street fashion.', raised: 75000, target: 100000 },
    { id: 'cp3', name: 'WasteDAO', industry: 'GovTech', valuation: '$5M', equityAvailable: '5%', minCheck: 10000, riskRating: 'C', description: 'Tokenized trash collection.', raised: 450000, target: 500000 }
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
    { rank: 1, name: "0xSatoshi", location: "Tokyo, JP", score: 1542000, isVerified: true, isCapitalQualified: true },
    { rank: 2, name: "Builder_Jane", location: "New York, US", score: 1200500, isVerified: true, isCapitalQualified: true },
    { rank: 3, name: "CyberWolf", location: "Berlin, DE", score: 980000, isVerified: false, isCapitalQualified: false },
    { rank: 4, name: "GridRunner", location: "Dallas, US", score: 850000, isVerified: true, isCapitalQualified: true },
    { rank: 5, name: "NeonArchitect", location: "London, UK", score: 720000, isVerified: false, isCapitalQualified: false },
];

export const LEVEL_CONFIG = [
  { level: 1, minPoints: 0, name: 'Intern', tapMultiplier: 1 },
  { level: 2, minPoints: 1000, name: 'Builder', tapMultiplier: 2 },
  { level: 3, minPoints: 5000, name: 'Architect', tapMultiplier: 3 },
  { level: 4, minPoints: 25000, name: 'Founder', tapMultiplier: 5 },
  { level: 5, minPoints: 100000, name: 'Unicorn', tapMultiplier: 10 },
];

export const REFERRAL_TIERS = [
  { count: 1, reward: 500 },
  { count: 5, reward: 2500 },
  { count: 10, reward: 5000 },
  { count: 25, reward: 15000 },
];

export const BRI_CONFIG = {
  PROTOCOL_WEIGHT: 3,
  REFERRAL_QUALITY_WEIGHT: 2,
  DEVPOST_WEIGHT: 100,
  GITHUB_WEIGHT: 50,
  STREAK_WEIGHT: 10,
};

export const VAULT_MULTIPLIERS = {
  BRONZE: 1.05,
  SILVER: 1.1,
  GOLD: 1.25,
  UNICORN: 1.5,
};