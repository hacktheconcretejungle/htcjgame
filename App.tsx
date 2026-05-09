
import { useState, useEffect, useRef, FC } from 'react';
import { 
    Zap, Users, Target, Home, Cpu, Award, Terminal, Share2, 
    Shield, Activity, MapPin, Globe, CheckCircle, Package, Crown, X, 
    TrendingUp, ShoppingBag, ArrowUpRight, Github, Briefcase, Wallet, 
    DollarSign, Menu, LogOut, Settings, HelpCircle, FileText, Lock, 
    Play, Pause, BarChart3, ChevronRight, LayoutGrid, Search, Clock,
    Layers, Briefcase as BriefcaseIcon, Cloud, CloudOff, RefreshCw,
    Twitter, Disc as Discord, ExternalLink, ShieldAlert, Scale, Info, Brain
} from 'lucide-react';
import { UserState, INITIAL_STATE, Mission } from './types';
import { 
    MISSIONS, EXCHANGE_ITEMS, BOUNTIES, CAPITAL_PROJECTS, 
    MOCK_LEADERBOARD, LINKS, APP_VERSION, BRAND_COLORS 
} from './constants';
import { supabase } from './lib/supabase';

// --- BRANDING ---

const Logo = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
    <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_8px_rgba(57,255,20,0.6)]">
            <path 
                d="M50 5 L90 27.5 L90 72.5 L50 95 L10 72.5 L10 27.5 Z" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="4"
                className="text-neon-green"
            />
            <path 
                d="M35 30 L35 70 M65 30 L65 70 M35 50 L65 50" 
                fill="none" 
                stroke="white" 
                strokeWidth="8"
                strokeLinecap="square"
            />
            <rect x="15" y="45" width="4" height="10" fill="currentColor" className="text-neon-blue" />
            <rect x="81" y="45" width="4" height="10" fill="currentColor" className="text-neon-blue" />
        </svg>
    </div>
);

// --- SHARED COMPONENTS ---

const Footer = ({ onLegalClick }: { onLegalClick: (type: string) => void }) => (
    <footer className="w-full bg-black/95 border-t border-gray-800 py-10 px-6 mt-auto">
        <div className="max-w-md mx-auto space-y-8">
            <div className="flex flex-col items-center gap-4 text-center">
                <Logo size={48} />
                <div>
                    <h3 className="font-cyber text-lg text-white italic tracking-tighter">HTCJ // OPERATIVE OS</h3>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Transforming Urban Capital</p>
                </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 text-[11px] font-mono uppercase tracking-tighter">
                <div className="space-y-3">
                    <h4 className="text-neon-blue border-b border-gray-800 pb-1 flex items-center gap-2">
                        <Terminal size={12}/> CORE_NET
                    </h4>
                    <a href={LINKS.DEVPOST} target="_blank" className="flex items-center gap-1 text-gray-400 hover:text-neon-green">
                        Registry Docs <ExternalLink size={10}/>
                    </a>
                    <a href={LINKS.GITHUB} target="_blank" className="flex items-center gap-1 text-gray-400 hover:text-neon-green">
                        ClawCore Source <ExternalLink size={10}/>
                    </a>
                    <a href="#" className="block text-gray-400 hover:text-neon-green">Whitepaper v1.2</a>
                </div>
                <div className="space-y-3">
                    <h4 className="text-neon-green border-b border-gray-800 pb-1 flex items-center gap-2">
                        <Scale size={12}/> COMPLIANCE
                    </h4>
                    <button onClick={() => onLegalClick('terms')} className="block text-gray-400 hover:text-neon-green text-left">Terms & Protocols</button>
                    <button onClick={() => onLegalClick('privacy')} className="block text-gray-400 hover:text-neon-green text-left">Privacy Vault</button>
                    <button onClick={() => onLegalClick('risk')} className="block text-gray-400 hover:text-neon-green text-left">Risk Assessment</button>
                </div>
            </div>

            <div className="flex justify-center gap-6 py-4">
                <a href={LINKS.DISCORD} target="_blank" className="p-2 rounded bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-neon-blue transition-all">
                    <Discord size={20}/>
                </a>
                <a href="#" className="p-2 rounded bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-neon-blue transition-all">
                    <Twitter size={20}/>
                </a>
                <a href={LINKS.GITHUB} target="_blank" className="p-2 rounded bg-gray-900 border border-gray-800 text-gray-400 hover:text-white hover:border-neon-blue transition-all">
                    <Github size={20}/>
                </a>
            </div>
            
            <div className="text-center space-y-2">
                <p className="text-[8px] text-gray-700 uppercase tracking-[0.4em] font-mono">
                    &copy; 2024 HACK THE CONCRETE JUNGLE // ENCRYPTED NODE 0x7F2
                </p>
                <div className="flex justify-center gap-2 opacity-30 grayscale hover:grayscale-0 transition-all">
                    <img src="https://telegram.org/img/t_logo.png" className="h-3" alt="TON"/>
                    <img src="https://supabase.com/favicons/favicon-32x32.png" className="h-3" alt="Supabase"/>
                </div>
            </div>
        </div>
    </footer>
);

// 1. LANDING PAGE
const LandingPage = ({ onEnter }: { onEnter: () => void }) => (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Grid Decoration */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ 
            backgroundImage: `linear-gradient(to right, #39ff14 1px, transparent 1px), linear-gradient(to bottom, #39ff14 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
        }}></div>
        
        {/* Neon Light Bars */}
        <div className="absolute top-0 left-1/4 w-px h-64 bg-gradient-to-b from-neon-green/50 to-transparent"></div>
        <div className="absolute bottom-0 right-1/4 w-px h-64 bg-gradient-to-t from-neon-blue/50 to-transparent"></div>

        <div className="relative z-10 text-center space-y-10 max-w-sm animate-in fade-in zoom-in duration-700">
            <div className="inline-block relative">
                <div className="absolute inset-0 bg-neon-green blur-[60px] opacity-20 animate-pulse"></div>
                <Logo size={160} className="mx-auto" />
            </div>
            
            <div className="space-y-4">
                <h1 className="font-cyber text-5xl font-black text-white italic tracking-tighter leading-[0.9]">
                    HACK THE<br/>
                    <span className="text-neon-green drop-shadow-[0_0_10px_rgba(57,255,20,0.5)]">CONCRETE</span><br/>
                    JUNGLE
                </h1>
                <p className="font-tech text-gray-400 uppercase tracking-[0.3em] text-[10px] max-w-[280px] mx-auto leading-relaxed">
                    The Builder OS for Urban Disruptors. Skills. Capital. Influence.
                </p>
            </div>

            <div className="space-y-4">
                <div className="bg-gray-900/40 backdrop-blur-md border border-gray-800 p-5 rounded-2xl text-left font-mono text-[10px] space-y-2 shadow-2xl">
                    <div className="flex justify-between items-center text-neon-blue">
                        <span className="flex items-center gap-1"><Activity size={10}/> UPLINK STATUS:</span> 
                        <span className="animate-pulse bg-neon-blue/20 px-2 py-0.5 rounded">ENCRYPTED</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-500">
                        <span>> GLOBAL BUILDERS:</span> 
                        <span className="text-white">1,402 OPERATIVES</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-500">
                        <span>> TREASURY POOL:</span> 
                        <span className="text-neon-green">50,000 $JUNGLE</span>
                    </div>
                </div>

                <button 
                    onClick={onEnter}
                    className="w-full bg-neon-green text-black font-black text-xl py-6 rounded-2xl uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(57,255,20,0.4)] hover:shadow-[0_0_60px_rgba(57,255,20,0.6)] hover:scale-[1.02] active:scale-95 transition-all group overflow-hidden relative"
                >
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></div>
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        Initialize OS <ArrowUpRight />
                    </span>
                </button>
            </div>
        </div>

        <div className="absolute bottom-10 text-center text-[8px] font-mono text-gray-600 uppercase tracking-widest animate-pulse">
            PRESS TO DEPLOY // [GATEWAY: TON_CHAIN]
        </div>
    </div>
);

// 2. SPLASH SCREEN
const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, 3500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-6 animate-in fade-in duration-500">
            <div className="text-center space-y-6">
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-neon-green blur-3xl opacity-20 animate-pulse"></div>
                    <Logo size={120} className="relative z-10 mx-auto" />
                </div>
                <div>
                    <h1 className="font-cyber text-3xl font-black text-white italic tracking-wider mb-2">
                        HTCJ <span className="text-neon-green">//</span> CITY GATE
                    </h1>
                    <p className="font-tech text-neon-blue tracking-[0.2em] text-sm animate-pulse">
                        ESTABLISHING SECURE UPLINK...
                    </p>
                </div>
                <div className="w-full max-w-[200px] h-1 bg-gray-900 rounded-full overflow-hidden mx-auto mt-8">
                    <div className="h-full bg-neon-green animate-[width_3s_ease-in-out_forwards]" style={{ width: '0%' }}></div>
                </div>
            </div>
        </div>
    );
};

// 3. ONBOARDING
const Onboarding = ({ onComplete }: { onComplete: (data: Partial<UserState>) => void }) => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({ city: 'Dallas', country: 'United States', handle: '', role: 'BUILDER' });

    const handleNext = () => {
        if (step === 3) {
            onComplete({
                city: formData.city,
                country: formData.country,
                builderHandle: formData.handle,
                role: formData.role as any,
                hasCompletedOnboarding: true,
                points: 250
            });
        } else {
            setStep(step + 1);
        }
    };

    return (
        <div className="fixed inset-0 bg-black z-40 flex flex-col p-6 animate-in slide-in-from-bottom duration-500 font-tech">
            <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full">
                {step === 1 && (
                    <div className="space-y-6">
                        <Globe size={48} className="text-neon-green mb-4" />
                        <h2 className="text-3xl font-black text-white uppercase italic">Establish Uplink</h2>
                        <p className="text-gray-400">Connect to your local node to sync with nearby builders.</p>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-neon-blue uppercase mb-1 block">City Node</label>
                                <select className="w-full bg-gray-900 border border-gray-700 text-white p-4 rounded-xl focus:border-neon-green outline-none appearance-none" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})}>
                                    <option>Dallas</option><option>New York</option><option>London</option><option>Tokyo</option><option>Berlin</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-xs text-neon-blue uppercase mb-1 block">Region</label>
                                <select className="w-full bg-gray-900 border border-gray-700 text-white p-4 rounded-xl focus:border-neon-green outline-none appearance-none" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})}>
                                    <option>United States</option><option>United Kingdom</option><option>Japan</option><option>Germany</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}
                {step === 2 && (
                    <div className="space-y-6">
                        <Users size={48} className="text-neon-green mb-4" />
                        <h2 className="text-3xl font-black text-white uppercase italic">Identity Setup</h2>
                        <p className="text-gray-400">Define your role in the concrete jungle.</p>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs text-neon-blue uppercase mb-1 block">Builder Handle</label>
                                <input type="text" placeholder="e.g. Satoshi_Nakamoto" className="w-full bg-gray-900 border border-gray-700 text-white p-4 rounded-xl focus:border-neon-green outline-none" value={formData.handle} onChange={(e) => setFormData({...formData, handle: e.target.value})} />
                            </div>
                            <div>
                                <label className="text-xs text-neon-blue uppercase mb-1 block">Primary Protocol</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['BUILDER', 'INVESTOR', 'CREATOR', 'SPONSOR'].map(r => (
                                        <button key={r} onClick={() => setFormData({...formData, role: r})} className={`p-4 rounded-xl border text-sm font-bold transition-all ${formData.role === r ? 'bg-neon-green text-black border-neon-green scale-[1.05]' : 'bg-gray-900 text-gray-400 border-gray-800'}`}>{r}</button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                {step === 3 && (
                    <div className="text-center space-y-8 animate-in zoom-in duration-500">
                        <div className="w-32 h-32 bg-gray-900 rounded-full mx-auto flex items-center justify-center border-2 border-neon-green shadow-[0_0_50px_rgba(57,255,20,0.3)]">
                            <Package size={60} className="text-white animate-bounce" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black text-white uppercase italic mb-2">Welcome Operative</h2>
                            <p className="text-gray-400 text-sm">You have been granted initial startup credits.</p>
                        </div>
                        <div className="bg-gray-900 border border-gray-800 p-8 rounded-3xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-neon-green/5 group-hover:bg-neon-green/10 transition-colors"></div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest mb-2 relative z-10 font-mono">Grant Authorization</div>
                            <div className="text-5xl font-black text-neon-green relative z-10 drop-shadow-[0_0_10px_rgba(57,255,20,0.4)]">250 $J</div>
                        </div>
                    </div>
                )}
            </div>
            <button onClick={handleNext} className="w-full bg-neon-green text-black font-black text-lg py-5 rounded-2xl uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all mt-6 shadow-xl">
                {step === 3 ? 'Access Mainframe' : 'Proceed to Identity'}
            </button>
        </div>
    );
};

const Header = ({ user, toggleMenu, syncStatus }: { user: UserState, toggleMenu: () => void, syncStatus: 'syncing' | 'synced' | 'error' }) => (
    <div className="sticky top-0 z-30 bg-black/80 backdrop-blur-md border-b border-gray-800 pb-2">
        <div className="flex justify-between items-center p-4">
            <button onClick={toggleMenu} className="text-gray-400 hover:text-white flex items-center gap-2 group">
                <Menu size={24} />
                <Logo size={20} className="opacity-50 group-hover:opacity-100 transition-opacity" />
            </button>
            <div className="text-center">
                <div className="text-[10px] font-mono text-neon-green tracking-[0.2em] mb-0.5 flex items-center justify-center gap-2">
                    {syncStatus === 'syncing' && <RefreshCw size={8} className="animate-spin text-neon-blue" />}
                    {syncStatus === 'synced' && <Cloud size={8} className="text-neon-green" />}
                    {syncStatus === 'error' && <CloudOff size={8} className="text-red-500" />}
                    {APP_VERSION}
                </div>
                <div className="font-cyber font-black text-white italic text-xs sm:text-base tracking-tighter">HACK THE CONCRETE JUNGLE</div>
            </div>
            <div className="w-9 h-9 rounded-lg bg-gray-900 border border-gray-700 overflow-hidden flex items-center justify-center group cursor-pointer hover:border-neon-blue transition-colors">
                <Terminal size={18} className="text-neon-green group-hover:text-neon-blue transition-colors" />
            </div>
        </div>
        <div className="flex justify-between items-center px-4 py-1">
            <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></span>
                <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">{user.city} :: {user.role}</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-black font-mono">
                <span className="text-neon-green drop-shadow-[0_0_5px_rgba(57,255,20,0.3)]">{Math.floor(user.points).toLocaleString()} $J</span>
                <span className="text-white flex items-center gap-1"><Zap size={10} className="text-yellow-400 fill-yellow-400"/> {Math.floor(user.energy)}%</span>
            </div>
        </div>
    </div>
);

const LegalModal = ({ type, onClose }: { type: string, onClose: () => void }) => {
    const legalContentMap: Record<string, { title: string, body: string, icon: any }> = {
        terms: {
            title: "OPERATIVE PROTOCOLS (TERMS)",
            icon: Scale,
            body: `// SYSTEM DIRECTIVE 1.0 //
            
            1. ACCEPTANCE OF GRID ACCESS: By initializing the OS, you acknowledge that HTCJ is a gamified educational simulation. 
            
            2. VIRTUAL ASSETS ($JUNGLE): These points represent educational progression and in-game reputation. They are not legal tender, security, or financial investment instruments. They carry zero real-world monetary value until/unless a TGE occurs on the TON blockchain.
            
            3. HACKING POLICY: Real-world cyber attacks on HTCJ infrastructure will result in immediate permanent expulsion from the grid and legal referral. Automated clicking scripts are forbidden unless officially purchased as a Node Upgrade.
            
            4. UPDATES & HARD FORKS: HTCJ is under active development. Game mechanics, rewards, and "Concrete Jungle" physics may be updated or rebalanced at the discretion of the Core Dev Team.`
        },
        privacy: {
            title: "DATA VAULT (PRIVACY)",
            icon: Shield,
            body: `// ENCRYPTION STATUS: ACTIVE //
            
            1. TELEGRAM SYNC: We store your public Telegram ID and profile metadata to uniquely identify your operative identity across the grid.
            
            2. PERSISTENCE: Your game state is synchronized with our Supabase encrypted database.
            
            3. ZERO CORPORATE SALE: Your data is never sold to external data brokers. We value operative privacy above all else.
            
            4. ON-CHAIN MINTING: If you opt-in to TON wallet integration, certain identity attributes may be permanently written to the blockchain as Soulbound Tokens (SBTs).`
        },
        risk: {
            title: "RISK ASSESSMENT",
            icon: ShieldAlert,
            body: `// WARNING: HIGH VOLATILITY ZONE //
            
            1. SIMULATION DISCLOSURE: The "Capital Lab" and startup valuation tools provide simulated outcomes based on hypothetical market conditions. Success in the Jungle does not guarantee success in real-world venture capital markets.
            
            2. NO FINANCIAL ADVICE: HTCJ Operatives do not provide financial advice. Consult a licensed financial advisor before making real-world investments.
            
            3. GRID VOLATILITY: In-game asset values (items, project equity) may fluctuate wildly based on community participation and protocol updates.`
        }
    };

    const content = legalContentMap[type] || legalContentMap.terms;
    const Icon = content.icon;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-gray-900 border border-gray-700 w-full max-w-md max-h-[85vh] flex flex-col rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
                <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-black/50">
                    <h2 className="font-cyber text-[10px] text-white uppercase tracking-widest flex items-center gap-2">
                        <Icon size={16} className="text-neon-blue"/>
                        {content.title}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
                        <X size={20} className="text-gray-500 hover:text-white"/>
                    </button>
                </div>
                <div className="p-8 overflow-y-auto text-xs text-gray-400 space-y-6 font-mono leading-relaxed bg-[#0a0a0a]">
                    <div className="p-4 bg-neon-blue/5 border border-neon-blue/20 rounded-xl text-neon-blue italic">
                        "In the jungle, code is law. Knowledge is the only true currency."
                    </div>
                    <div className="whitespace-pre-line">
                        {content.body}
                    </div>
                </div>
                <div className="p-6 border-t border-gray-800 bg-black">
                    <button onClick={onClose} className="w-full bg-neon-green text-black py-4 rounded-2xl font-black uppercase tracking-widest shadow-[0_0_20px_rgba(57,255,20,0.2)] hover:scale-[1.01] active:scale-95 transition-all">
                        Accept Protocols
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- MAIN APP ---

export const App = () => {
    const [loading, setLoading] = useState(true);
    const [view, setView] = useState<'landing' | 'app'>('landing');
    const [activeTab, setActiveTab] = useState('home');
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<UserState>(INITIAL_STATE);
    const [syncStatus, setSyncStatus] = useState<'syncing' | 'synced' | 'error'>('synced');
    const [legalType, setLegalType] = useState<string | null>(null);
    
    // Primary identity (Telegram integration mock)
    const userId = useRef("tg_user_id_001").current;

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const { data, error } = await supabase.from('profiles').select('state_data').eq('id', userId).single();
                if (data?.state_data) {
                    setUser(data.state_data);
                    setView('app');
                }
            } catch (err) {
                console.warn("Grid profile not detected. Preparing for new deployment.");
            } finally {
                setLoading(false);
            }
        };
        fetchUserData();
    }, [userId]);

    useEffect(() => {
        if (!user.hasCompletedOnboarding) return;
        const syncTimer = setTimeout(async () => {
            setSyncStatus('syncing');
            const { error } = await supabase
                .from('profiles')
                .upsert({ 
                    id: userId, 
                    state_data: user, 
                    updated_at: new Date().toISOString(),
                    bri_score: user.briScore,
                    capital_tier: user.capitalTier,
                    role: user.role,
                    username: user.username
                });
            setSyncStatus(error ? 'error' : 'synced');
        }, 2500);
        return () => clearTimeout(syncTimer);
    }, [user, userId]);

    // Passive Mining Loop
    useEffect(() => {
        if (!user.passiveIncomeRate || user.passiveIncomeRate === 0) return;
        const interval = setInterval(() => {
            setUser(prev => ({
                ...prev,
                points: prev.points + (prev.passiveIncomeRate / 3600)
            }));
        }, 1000);
        return () => clearInterval(interval);
    }, [user.passiveIncomeRate]);

    const handleTap = () => {
        if (user.energy >= 1) {
            setUser(prev => ({ ...prev, points: prev.points + 1.25, energy: prev.energy - 0.5 }));
        }
    };

    if (loading) return <SplashScreen onComplete={() => setLoading(false)} />;

    if (view === 'landing') {
        return (
            <div className="flex flex-col min-h-screen">
                <LandingPage onEnter={() => setView('app')} />
                <Footer onLegalClick={setLegalType} />
                {legalType && <LegalModal type={legalType} onClose={() => setLegalType(null)} />}
            </div>
        );
    }

    if (!user.hasCompletedOnboarding) return <Onboarding onComplete={(data) => setUser(prev => ({ ...prev, ...data }))} />;

    return (
        <div className="min-h-screen bg-black text-white font-sans antialiased flex flex-col">
            <Header user={user} toggleMenu={() => setMenuOpen(true)} syncStatus={syncStatus} />
            
            <main className="max-w-md mx-auto w-full flex-1 pb-32 animate-in fade-in duration-500 overflow-y-auto no-scrollbar">
                {activeTab === 'home' && <HomeView user={user} onTap={handleTap} />}
                {activeTab === 'earn' && <BuilderOps goToRegistry={() => setActiveTab('registry')} />}
                {activeTab === 'city' && <CityGrid user={user} />}
                {activeTab === 'registry' && <ProjectRegistry />}
                {activeTab === 'intel' && <IntelView />}
                {activeTab === 'profile' && <OperativeID user={user} onLegalClick={setLegalType} />}
            </main>

            <div className="fixed bottom-0 left-0 right-0 bg-black/95 backdrop-blur-xl border-t border-gray-800/80 py-3 px-6 z-20 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
                <div className="flex justify-between items-center max-w-md mx-auto">
                    {[
                        { id: 'home', icon: LayoutGrid, label: 'GRID' },
                        { id: 'earn', icon: Target, label: 'OPS' },
                        { id: 'city', icon: Globe, label: 'CITY' },
                        { id: 'registry', icon: Layers, label: 'REGISTRY' },
                        { id: 'intel', icon: Brain, label: 'INTEL' },
                        { id: 'profile', icon: Users, label: 'ID' },
                    ].map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-300 relative ${activeTab === tab.id ? 'text-neon-green' : 'text-gray-500 hover:text-gray-300'}`}>
                            <tab.icon size={22} className={activeTab === tab.id ? 'drop-shadow-[0_0_8px_#39ff14]' : ''} />
                            <span className="text-[9px] font-black tracking-[0.2em]">{tab.label}</span>
                            {activeTab === tab.id && <div className="absolute -bottom-1 w-1 h-1 bg-neon-green rounded-full shadow-[0_0_10px_#39ff14] animate-pulse"></div>}
                        </button>
                    ))}
                </div>
            </div>

            {legalType && <LegalModal type={legalType} onClose={() => setLegalType(null)} />}
        </div>
    );
};

// --- SUB-VIEWS ---

const IntelView = () => (
    <div className="px-6 pt-6 pb-20">
        <div className="mb-10">
            <h2 className="text-3xl font-black italic flex items-center gap-3">
                <Brain className="text-neon-blue" />
                ECOSYSTEM INTEL
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">AI-Generated Strategic Insights</p>
        </div>

        <div className="space-y-4">
            {/* Emerging AI Cluster */}
            <div className="bg-gradient-to-br from-purple-900/20 to-black border border-purple-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl group hover:border-purple-500/50 transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-10"><Cpu size={60}/></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center border border-purple-500/40">
                            <TrendingUp size={20} className="text-purple-400"/>
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest block">Opportunity Detected</span>
                            <h3 className="font-black text-white text-lg uppercase italic tracking-tight">Emerging AI Cluster</h3>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4">3 nascent AI agent projects identified in the Dallas node. High synergy potential for collaborative infrastructure builds.</p>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full border border-purple-500/30">AI AGENTS</span>
                        <span className="text-[9px] font-bold bg-green-500/20 text-green-300 px-3 py-1 rounded-full border border-green-500/30">HIGH POTENTIAL</span>
                    </div>
                </div>
            </div>

            {/* Incubation Ready */}
            <div className="bg-gradient-to-br from-green-900/20 to-black border border-green-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl group hover:border-green-500/50 transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-10"><Briefcase size={60}/></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/40">
                            <Award size={20} className="text-green-400"/>
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-green-400 uppercase tracking-widest block">Ready to Launch</span>
                            <h3 className="font-black text-white text-lg uppercase italic tracking-tight">Incubation Ready</h3>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4">2 projects have completed MVP stage and are seeking seed funding. Average valuation ask: $500K.</p>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold bg-green-500/20 text-green-300 px-3 py-1 rounded-full border border-green-500/30">SEEKING CAPITAL</span>
                        <span className="text-[9px] font-bold bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full border border-yellow-500/30">MVP STAGE</span>
                    </div>
                </div>
            </div>

            {/* Talent Gap Identified */}
            <div className="bg-gradient-to-br from-blue-900/20 to-black border border-blue-500/30 rounded-3xl p-6 relative overflow-hidden shadow-2xl group hover:border-blue-500/50 transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-10"><Users size={60}/></div>
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/40">
                            <Target size={20} className="text-blue-400"/>
                        </div>
                        <div>
                            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest block">Skills Shortage</span>
                            <h3 className="font-black text-white text-lg uppercase italic tracking-tight">Talent Gap Identified</h3>
                        </div>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4">Smart contract auditing and AI integration specialists in high demand. 8 open bounties awaiting expertise.</p>
                    <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30">8 BOUNTIES</span>
                        <span className="text-[9px] font-bold bg-red-500/20 text-red-300 px-3 py-1 rounded-full border border-red-500/30">URGENT</span>
                    </div>
                </div>
            </div>
        </div>

        {/* Command Center Link */}
        <a 
            href={LINKS.COMMAND_CENTER} 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full mt-8 bg-gray-900 border border-gray-700 p-5 rounded-3xl flex items-center justify-between group hover:bg-gray-800 hover:border-neon-blue transition-all"
        >
            <div className="flex items-center gap-4">
                <div className="p-3 bg-black rounded-2xl border border-gray-600 group-hover:border-neon-blue transition-colors">
                    <Cpu size={20} className="text-neon-blue"/>
                </div>
                <div className="text-left">
                    <div className="text-sm font-black text-white tracking-tight uppercase">Access Command Center</div>
                    <div className="text-[10px] text-gray-500 font-mono uppercase">AI Analytics & Admin Panel</div>
                </div>
            </div>
            <ExternalLink size={18} className="text-gray-600 group-hover:text-neon-blue transition-colors"/>
        </a>
    </div>
);

const HomeView = ({ user, onTap }: { user: UserState, onTap: any }) => (
    <div className="px-6 pt-6 flex flex-col items-center">
        <div className="w-full bg-gradient-to-r from-yellow-900/30 to-black/50 border border-yellow-500/30 rounded-2xl p-4 mb-10 flex items-center justify-between shadow-2xl">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center border border-yellow-500/20">
                    <Activity size={18} className="text-yellow-500 animate-pulse" />
                </div>
                <div className="text-left">
                    <span className="text-[10px] font-black text-yellow-500 uppercase tracking-widest block">Core Overclock Active</span>
                    <span className="text-[9px] text-gray-500 font-mono">+25% Efficiency Gain</span>
                </div>
            </div>
            <div className="text-right">
                <span className="text-[9px] text-gray-600 font-mono block">STABILITY</span>
                <span className="text-[10px] font-black text-white">99.9%</span>
            </div>
        </div>

        <div className="relative mb-12">
            <div 
                className="w-72 h-72 rounded-full border-2 border-gray-800 bg-gray-900/40 flex items-center justify-center relative overflow-hidden active:scale-95 transition-all cursor-pointer shadow-[0_0_80px_rgba(57,255,20,0.1)] group"
                onPointerDown={onTap}
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-green/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Logo size={140} className={`drop-shadow-[0_0_20px_rgba(57,255,20,0.4)] ${user.energy > 0 ? 'opacity-100' : 'opacity-20'} group-active:scale-90 transition-transform`} />
                
                {/* HUD Elements around the Node */}
                <div className="absolute inset-4 border border-dashed border-gray-800 rounded-full animate-[spin_20s_linear_infinite] pointer-events-none"></div>
                <div className="absolute inset-8 border border-dotted border-neon-blue/20 rounded-full animate-[spin_10s_linear_infinite_reverse] pointer-events-none"></div>
            </div>
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black border-2 border-neon-green px-8 py-2 rounded-2xl text-neon-green font-black text-xs tracking-[0.3em] shadow-[0_10px_30px_rgba(57,255,20,0.2)]">DEPLOY_NODE</div>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <div className="bg-gray-900/50 border border-gray-800 p-5 rounded-3xl flex flex-col items-center shadow-xl group hover:border-neon-green transition-colors">
                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono mb-1">Passive Yield</span>
                <span className="text-2xl font-black text-white italic">+{user.passiveIncomeRate}<span className="text-[10px] text-gray-400 not-italic ml-1">/hr</span></span>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 p-5 rounded-3xl flex flex-col items-center shadow-xl group hover:border-neon-blue transition-colors">
                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono mb-1">Reputation Score</span>
                <span className="text-2xl font-black text-neon-blue italic">{user.briScore}</span>
            </div>
        </div>
        
        <button className="w-full bg-gray-900 border border-gray-700 p-5 rounded-3xl flex items-center justify-between group hover:bg-gray-800 transition-all">
            <div className="flex items-center gap-4">
                <div className="p-3 bg-black rounded-2xl border border-gray-600 group-hover:border-neon-green transition-colors"><TrendingUp size={20} className="text-neon-green"/></div>
                <div className="text-left">
                    <div className="text-sm font-black text-white tracking-tight">Upgrade Infrastructure</div>
                    <div className="text-[10px] text-gray-500 font-mono uppercase">Current Level: {user.nodeLevel}</div>
                </div>
            </div>
            <ChevronRight size={18} className="text-gray-600 group-hover:text-white transition-colors" />
        </button>
    </div>
);

const BuilderOps = ({ goToRegistry }: { goToRegistry: () => void }) => (
    <div className="px-6 pt-6">
        <div className="flex justify-between items-end mb-8">
            <div>
                <h2 className="text-3xl font-black italic flex items-center gap-3">
                    <Target className="text-neon-green" />
                    BUILDER OPS
                </h2>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Authorized Missions for Operatives</p>
            </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-3xl p-6 mb-10 shadow-2xl relative overflow-hidden group cursor-pointer" onClick={goToRegistry}>
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Layers size={80}/></div>
            <div className="relative z-10">
                <h3 className="font-black text-white text-lg italic tracking-tight uppercase">Ready to raise?</h3>
                <p className="text-xs text-gray-500 mt-2 max-w-[180px] leading-relaxed">List your build in the Project Registry to attract Tier-1 capital and talent.</p>
                <button className="mt-5 bg-neon-green/10 text-neon-green border border-neon-green/40 text-[10px] font-black px-6 py-2 rounded-xl uppercase tracking-widest hover:bg-neon-green hover:text-black transition-all">Registry Access</button>
            </div>
        </div>

        <div className="space-y-4">
            <h3 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] mb-2 px-2">Daily Directive</h3>
            {MISSIONS.filter(m => m.type === 'DAILY').map(m => (
                <div key={m.id} className="bg-gray-900/50 border border-gray-800 rounded-3xl p-5 hover:border-gray-600 transition-all group">
                    <div className="flex justify-between items-start mb-3">
                        <div className="space-y-1">
                            <h3 className="font-black text-white text-sm tracking-tight uppercase group-hover:text-neon-green transition-colors">{m.title}</h3>
                            <p className="text-xs text-gray-500 leading-relaxed">{m.description}</p>
                        </div>
                        <span className="text-[9px] font-black bg-black border border-gray-800 text-gray-400 px-3 py-1 rounded-full">{m.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800/50">
                        <div className="flex items-center gap-4">
                            <span className="text-xs font-black text-neon-green">+{m.reward} $J</span>
                            <span className="text-[9px] font-bold text-neon-blue uppercase">+{m.briReward} BRI</span>
                        </div>
                        <button className="bg-white text-black text-[10px] font-black px-6 py-2.5 rounded-xl uppercase tracking-widest active:scale-95 transition-all shadow-lg">EXECUTE</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const CityGrid = ({ user }: { user: UserState }) => (
    <div className="px-6 pt-6">
        <div className="mb-10">
            <h2 className="text-3xl font-black italic flex items-center gap-3">
                <Globe className="text-neon-blue" />
                CITY GRID
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Live Builder Ranking // Global Nodes</p>
        </div>

        <div className="bg-gradient-to-r from-gray-900 via-gray-900 to-black border border-neon-blue/30 rounded-3xl p-6 mb-10 flex items-center justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-neon-blue/20 animate-pulse"></div>
            <div className="flex items-center gap-5 relative z-10">
                <div className="text-4xl font-black text-white italic group-hover:scale-110 transition-transform">#142</div>
                <div>
                    <div className="font-black text-white text-sm uppercase tracking-tight">YOU // {user.builderHandle || 'OPERATIVE'}</div>
                    <div className="text-[10px] text-neon-blue font-mono uppercase tracking-widest mt-1">{user.city} :: {user.country}</div>
                </div>
            </div>
            <div className="text-right relative z-10">
                <div className="text-2xl font-black text-neon-green drop-shadow-[0_0_8px_rgba(57,255,20,0.3)]">{Math.floor(user.points).toLocaleString()}</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-[0.2em] font-mono font-bold mt-1">Score</div>
            </div>
        </div>

        <div className="space-y-1 mb-10">
            {MOCK_LEADERBOARD.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-4 border-b border-gray-800/50 hover:bg-gray-900/20 transition-all group cursor-default">
                    <div className="flex items-center gap-5">
                        <div className={`w-8 text-center font-black text-lg ${i < 3 ? 'text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.3)]' : 'text-gray-700'}`}>{p.rank}</div>
                        <div className="space-y-1">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-200 font-bold group-hover:text-white transition-colors uppercase tracking-tight">{p.name}</span>
                                {p.isVerified && <CheckCircle size={12} className="text-neon-blue" />}
                            </div>
                            <div className="text-[10px] text-gray-600 font-mono uppercase tracking-widest">{p.location}</div>
                        </div>
                    </div>
                    <div className="font-mono text-sm text-neon-green font-black">{p.score.toLocaleString()}</div>
                </div>
            ))}
        </div>
    </div>
);

const ProjectRegistry = () => (
    <div className="px-6 pt-6">
        <div className="mb-10">
            <h2 className="text-3xl font-black italic flex items-center gap-3">
                <Layers className="text-neon-green" />
                REGISTRY
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">The Capital Ledger of the Underground</p>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-10">
            {[1,2,3,4,5,6].map(i => (
                <div key={i} className="bg-gray-900/50 border border-gray-800 p-4 rounded-3xl flex flex-col group hover:border-neon-blue transition-all cursor-pointer">
                    <div className="aspect-square bg-black rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-neon-blue/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <Logo size={40} className="opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all" />
                        <div className="absolute top-2 right-2 flex gap-1">
                            <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></div>
                        </div>
                    </div>
                    <h4 className="text-xs font-black text-white leading-tight mb-1 uppercase tracking-tight group-hover:text-neon-blue transition-colors">Project Delta {i}</h4>
                    <div className="flex justify-between items-center mt-auto pt-2">
                        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Pre-Seed</span>
                        <span className="text-[9px] font-black text-neon-blue uppercase tracking-widest">Recruiting</span>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const OperativeID = ({ user, onLegalClick }: { user: UserState, onLegalClick: (type: string) => void }) => (
    <div className="px-6 pt-6 pb-20">
        <div className="mb-10">
            <h2 className="text-3xl font-black italic flex items-center gap-3">
                <Users className="text-neon-blue" />
                OPERATIVE ID
            </h2>
            <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mt-1">Verified Builder Reputation Index (BRI)</p>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-black border-2 border-gray-800 rounded-[2.5rem] p-8 relative overflow-hidden mb-8 shadow-2xl">
            <div className="absolute top-0 right-0 p-8 opacity-5"><Logo size={180} className="transform rotate-12" /></div>
            <div className="relative z-10">
                <div className="flex items-center gap-6 mb-10">
                    <div className="w-20 h-20 bg-black rounded-[1.5rem] border-2 border-neon-green flex items-center justify-center shadow-[0_0_30px_rgba(57,255,20,0.2)]">
                        <Logo size={40} />
                    </div>
                    <div className="space-y-1">
                        <h3 className="text-2xl font-black text-white uppercase italic tracking-tighter">{user.builderHandle || user.username}</h3>
                        <div className="text-[10px] font-black text-neon-green bg-neon-green/10 px-3 py-1 rounded-full inline-block border border-neon-green/30 uppercase tracking-widest">
                            {user.role} // LVL {user.level}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 border-t border-gray-800 pt-8 font-mono">
                    <div className="space-y-1">
                        <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">BRI Score</div>
                        <div className="text-3xl font-black text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{user.briScore}</div>
                    </div>
                    <div className="space-y-1">
                        <div className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Capital Tier</div>
                        <div className="text-3xl font-black text-yellow-500 drop-shadow-[0_0_10px_rgba(234,179,8,0.2)]">{user.capitalTier}</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div className="space-y-3 mb-12">
            <h4 className="text-[10px] font-black text-gray-600 uppercase tracking-[0.3em] px-2 mb-2">Legal Compliance Protocols</h4>
            <button onClick={() => onLegalClick('terms')} className="w-full bg-gray-900/50 p-5 rounded-2xl border border-gray-800 flex justify-between items-center text-xs font-black text-gray-400 group hover:border-gray-600 transition-all">
                <span className="flex items-center gap-3"><Scale size={16} className="text-neon-blue"/> TERMS OF SERVICE</span>
                <ChevronRight size={16} className="text-gray-700 group-hover:text-white" />
            </button>
            <button onClick={() => onLegalClick('privacy')} className="w-full bg-gray-900/50 p-5 rounded-2xl border border-gray-800 flex justify-between items-center text-xs font-black text-gray-400 group hover:border-gray-600 transition-all">
                <span className="flex items-center gap-3"><Shield size={16} className="text-neon-green"/> PRIVACY PROTOCOL</span>
                <ChevronRight size={16} className="text-gray-700 group-hover:text-white" />
            </button>
            <button onClick={() => onLegalClick('risk')} className="w-full bg-gray-900/50 p-5 rounded-2xl border border-gray-800 flex justify-between items-center text-xs font-black text-gray-400 group hover:border-gray-600 transition-all">
                <span className="flex items-center gap-3"><ShieldAlert size={16} className="text-red-500"/> RISK ASSESSMENT</span>
                <ChevronRight size={16} className="text-gray-700 group-hover:text-white" />
            </button>
        </div>

        <div className="bg-gray-900 border-2 border-dashed border-gray-800 p-8 rounded-[2.5rem] text-center shadow-2xl group hover:border-neon-blue transition-all">
            <div className="text-[10px] text-gray-500 mb-3 font-mono uppercase tracking-[0.4em] font-bold">Personal Uplink Code</div>
            <div className="bg-black border border-gray-800 p-5 rounded-2xl font-mono text-2xl text-white tracking-[0.3em] mb-8 font-black shadow-inner">
                HTCJ-{user.username.substring(0,3).toUpperCase()}88
            </div>
            <button className="w-full bg-white text-black font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl uppercase tracking-widest text-sm">
                <Share2 size={20} /> Broadcast Recruitment Link
            </button>
        </div>
    </div>
);
