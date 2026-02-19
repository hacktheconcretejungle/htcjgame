-- ==========================================
-- HACK THE CONCRETE JUNGLE (HTCJ) 
-- DATABASE SCHEMA v2.0.0 // PRODUCTION
-- ==========================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. PROFILES (Operative Data)
-- Primary store for user identity and serialized game state.
CREATE TABLE IF NOT EXISTS public.profiles (
    id TEXT PRIMARY KEY, -- Telegram User ID (e.g., 'tg_123456')
    username TEXT UNIQUE,
    builder_handle TEXT UNIQUE,
    role TEXT CHECK (role IN ('BUILDER', 'INVESTOR', 'CREATOR', 'SPONSOR')) DEFAULT 'BUILDER',
    city TEXT DEFAULT 'Global',
    country TEXT DEFAULT 'Earth',
    state_data JSONB NOT NULL DEFAULT '{}'::jsonb,
    bri_score INTEGER DEFAULT 100,
    capital_tier TEXT CHECK (capital_tier IN ('BRONZE', 'SILVER', 'GOLD', 'UNICORN')) DEFAULT 'BRONZE',
    is_verified BOOLEAN DEFAULT false,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PROJECTS (The Registry)
-- Builders list their startups/tools here to attract funding and talent.
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    owner_id TEXT REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    industry TEXT NOT NULL,
    description TEXT NOT NULL,
    valuation TEXT DEFAULT '$0',
    equity_offered TEXT DEFAULT '0%',
    status TEXT CHECK (status IN ('DRAFT', 'PENDING', 'RECRUITING', 'FUNDED', 'ARCHIVED')) DEFAULT 'PENDING',
    github_url TEXT,
    demo_url TEXT,
    tags TEXT[],
    raised_jungle BIGINT DEFAULT 0,
    target_jungle BIGINT DEFAULT 1000000,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. BOUNTIES (Sponsor Missions)
-- High-value tasks funded by external sponsors or the HTCJ Treasury.
CREATE TABLE IF NOT EXISTS public.bounties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sponsor_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    reward_jungle INTEGER NOT NULL,
    reward_cash TEXT, -- Optional USD reward description
    deadline TIMESTAMP WITH TIME ZONE,
    requirements TEXT,
    external_link TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. REFERRALS (The Uplink Loop)
-- Explicit tracking of inviter/invitee relationships for the 5% loop.
CREATE TABLE IF NOT EXISTS public.referrals (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    inviter_id TEXT REFERENCES public.profiles(id) NOT NULL,
    invitee_id TEXT REFERENCES public.profiles(id) UNIQUE NOT NULL,
    referral_code TEXT NOT NULL,
    earned_jungle_commission BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. SECURITY: Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bounties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

-- 7. POLICIES

-- Profiles: Users only manage their own profile
CREATE POLICY "Users can manage own profile" ON public.profiles
    FOR ALL USING (auth.uid()::text = id);

-- Projects: Everyone can read active projects, owners can manage theirs
CREATE POLICY "Public projects are viewable by all" ON public.projects
    FOR SELECT USING (status != 'DRAFT');

CREATE POLICY "Owners manage their own projects" ON public.projects
    FOR ALL USING (auth.uid()::text = owner_id);

-- Bounties: Read-only for everyone (managed by system admins)
CREATE POLICY "Bounties are viewable by all" ON public.bounties
    FOR SELECT USING (true);

-- Referrals: Users can see their own referral records
CREATE POLICY "Users can view their inviter/invitee links" ON public.referrals
    FOR SELECT USING (auth.uid()::text = inviter_id OR auth.uid()::text = invitee_id);

-- 8. TRIGGERS
-- Auto-update the 'updated_at' column on profile changes
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON public.profiles 
    FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
