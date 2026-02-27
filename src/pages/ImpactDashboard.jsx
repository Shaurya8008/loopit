import React from 'react';
import { Leaf, Award, TrendingUp, Recycle, Zap, Target, Star, Shield, Flame, Sparkles, Scale, Package } from 'lucide-react';
import FloatingParticles from '../components/FloatingParticles';
import ScrollReveal from '../components/ScrollReveal';
import RollingNumberCard from '../components/RollingNumberCard';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useT } from '../utils/theme';

const allBadges = [
    { id: 'loop_starter', label: 'Loop Starter', desc: 'Listed first waste', icon: Zap, color: '#34d399' },
    { id: 'first_sale', label: 'First Sale', desc: 'First product sold', icon: Star, color: '#f59e0b' },
    { id: 'streak_7', label: '7-Day Streak', desc: 'Active 7 days', icon: Flame, color: '#f97316' },
    { id: '100kg', label: '100kg Recycled', desc: 'Total crosses 100kg', icon: Target, color: '#3b82f6' },
    { id: 'zero_landfill', label: 'Zero Landfill', desc: 'All listings recycled', icon: Shield, color: '#8b5cf6' },
];

const generateEcoScoreTrend = (currentScore) => {
    return [];
};

const EcoScoreGraph = ({ data, isDark }) => {
    const w = 600, h = 180, pad = { top: 20, right: 15, bottom: 30, left: 40 };
    const cW = w - pad.left - pad.right, cH = h - pad.top - pad.bottom;
    const pts = data.map((d, i) => ({ x: pad.left + (i / (data.length - 1)) * cW, y: pad.top + cH - (d.score / 100) * cH }));
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
    const area = `${line} L${pts[pts.length - 1].x},${pad.top + cH} L${pts[0].x},${pad.top + cH} Z`;
    const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    const textColor = isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.3)';

    return (
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto">
            {[0, 25, 50, 75, 100].map(v => {
                const y = pad.top + cH - (v / 100) * cH;
                return (<g key={v}><line x1={pad.left} y1={y} x2={w - pad.right} y2={y} stroke={gridColor} strokeWidth="1" strokeDasharray="4 4" /><text x={pad.left - 8} y={y + 4} textAnchor="end" fill={textColor} fontSize="10" fontWeight="600">{v}</text></g>);
            })}
            <defs><linearGradient id="aG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#34d399" stopOpacity="0.15" /><stop offset="100%" stopColor="#34d399" stopOpacity="0" /></linearGradient></defs>
            <path d={area} fill="url(#aG)" /><path d={line} fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={i === pts.length - 1 ? 4 : 0} fill="#34d399" stroke={isDark ? '#0a0a0a' : '#fff'} strokeWidth="2" />)}
            {data.filter((_, i) => i % 7 === 0 || i === data.length - 1).map((d) => {
                const i = data.indexOf(d);
                return <text key={i} x={pad.left + (i / (data.length - 1)) * cW} y={h - 6} textAnchor="middle" fill={textColor} fontSize="9" fontWeight="600">{d.date}</text>;
            })}
        </svg>
    );
};

const ImpactDashboard = () => {
    const { impactStats, wasteListings } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const myListings = wasteListings.filter(l => l.sellerId === user.uid);
    const totalWasteKg = myListings.reduce((acc, l) => acc + (parseFloat(l.quantity) || 0), 0);
    const co2Saved = Math.round(totalWasteKg * 0.5);
    const ecoScoreTrend = user.ecoScoreHistory || [{ date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }), score: user.ecoScore || 0 }];

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-emerald-50 to-white')}`} />
                <div className={`absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-emerald-900/15', 'bg-emerald-200/40')}`} />
                {isDark && <FloatingParticles particleCount={35} particleSize={1.2} particleOpacity={0.3} particleColor="#34d399" mouseGravity="repel" mouseInfluence={100} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-emerald-300', 'bg-emerald-50 border-emerald-200 text-emerald-700')}`}><Sparkles size={12} /> Your Impact</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Impact Dashboard</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Your personal contribution to the circular economy.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#0c0c0c]', 'bg-white')}`}>
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><TrendingUp size={20} className="text-emerald-400" /> Personal Stats</h2></ScrollReveal>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <RollingNumberCard value={totalWasteKg} label="Waste Listed" suffix=" kg" icon={Scale} glowColor="#34d399" delay={0} />
                        <RollingNumberCard value={user.totalEarnings} label="Total Earned" prefix="₹" icon={TrendingUp} glowColor="#a78bfa" delay={150} />
                        <RollingNumberCard value={co2Saved} label="CO₂ Saved" suffix=" kg" icon={Leaf} glowColor="#22d3ee" delay={300} />
                        <ScrollReveal delay={450}>
                            <div className={`rounded-3xl p-8 border text-center flex flex-col items-center justify-center h-full ${t('bg-stone-900/90 border-stone-800/60', 'bg-emerald-50 border-emerald-200')}`}>
                                <div className="relative w-20 h-20">
                                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} strokeWidth="3" />
                                        <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray={`${user.ecoScore}, 100`} strokeLinecap="round" />
                                    </svg>
                                    <div className="absolute inset-0 flex items-center justify-center"><span className="text-2xl font-black text-emerald-400">{user.ecoScore}</span></div>
                                </div>
                                <p className={`text-[10px] font-bold uppercase tracking-[0.2em] mt-3 ${t('text-white/30', 'text-stone-400')}`}>Eco Score</p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#0a0a0a]', 'bg-stone-50')}`}>
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><TrendingUp size={20} className="text-emerald-400" /> Eco Score — Last 30 Days</h2></ScrollReveal>
                    <ScrollReveal delay={100}>
                        <div className={`rounded-3xl border p-6 md:p-8 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
                            <EcoScoreGraph data={ecoScoreTrend} isDark={isDark} />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#0c0c0c]', 'bg-white')}`}>
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><Award size={20} className="text-amber-400" /> Badges & Achievements</h2></ScrollReveal>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {allBadges.map((badge, i) => {
                            const earned = user.badges.includes(badge.id);
                            return (
                                <ScrollReveal key={badge.id} delay={i * 80}>
                                    <div className={`p-6 rounded-2xl border text-center space-y-3 transition-all ${earned
                                        ? t('bg-white/[0.04] border-white/10', 'bg-white border-stone-200 shadow-sm')
                                        : t('bg-white/[0.01] border-white/[0.04] opacity-30', 'bg-stone-100 border-stone-200 opacity-40')}`}>
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto" style={{ backgroundColor: `${badge.color}15`, color: badge.color }}><badge.icon size={24} /></div>
                                        <p className={`font-bold text-sm ${t('text-white', 'text-stone-900')}`}>{badge.label}</p>
                                        <p className={`text-[10px] ${t('text-white/20', 'text-stone-400')}`}>{badge.desc}</p>
                                        {earned && <span className="text-[9px] font-bold uppercase tracking-widest text-emerald-400">✓ Earned</span>}
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#080808]', 'bg-stone-50')}`}>
                {isDark && <FloatingParticles particleCount={20} particleSize={1} particleOpacity={0.15} particleColor="#2dd4bf" mouseGravity="repel" mouseInfluence={60} />}
                <div className="relative z-10 max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><Recycle size={20} className="text-teal-400" /> Platform-Wide Impact</h2></ScrollReveal>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <RollingNumberCard value={impactStats.totalWasteKg} label="Total Waste Recycled" suffix=" kg" icon={Scale} glowColor="#34d399" delay={0} />
                        <RollingNumberCard value={impactStats.totalProductsMade} label="Products Created" icon={Package} glowColor="#22d3ee" delay={150} />
                        <RollingNumberCard value={impactStats.totalEarned} label="Earned by Sellers" prefix="₹" icon={TrendingUp} glowColor="#a78bfa" delay={300} />
                        <RollingNumberCard value={impactStats.co2Saved} label="CO₂ Saved" suffix=" kg" icon={Leaf} glowColor="#2dd4bf" delay={450} />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ImpactDashboard;
