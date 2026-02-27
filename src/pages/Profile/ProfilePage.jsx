import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Scale, TrendingUp, Package, ShoppingCart, Leaf, Truck, Heart, Star, Award, Edit3, LogOut, MapPin, Calendar, Shield, Download, Users, CircleDollarSign, Recycle, Flame, PlusCircle } from 'lucide-react';
import ScrollReveal from '../../components/ScrollReveal';
import RollingNumberCard from '../../components/RollingNumberCard';
import StreakCounter from '../../components/StreakCounter';
import CreditsWidget from '../../components/CreditsWidget';
import ChallengeCard from '../../components/ChallengeCard';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { useT } from '../../utils/theme';

// Badge definitions
const ALL_BADGES = [
    { id: 'loop_starter', name: 'Loop Starter', desc: 'Listed your first waste', icon: '🌱', color: '#34d399' },
    { id: 'first_sale', name: 'First Sale', desc: 'Sold your first product', icon: '💰', color: '#a78bfa' },
    { id: 'streak_7', name: '7-Day Streak', desc: '7 days active in a row', icon: '🔥', color: '#fb923c' },
    { id: '100kg', name: '100kg Recycled', desc: 'Crossed 100kg milestone', icon: '♻️', color: '#22d3ee' },
    { id: 'zero_landfill', name: 'Zero Landfill', desc: 'All listings recycled', icon: '🏆', color: '#facc15' },
];

const WEEKLY_CHALLENGES = [
    { id: 1, title: 'Plastic Hero', description: 'Recycle 10kg of plastic this month', progress: 4.5, total: 10, unit: 'kg', rewardCredits: 50, color: 'emerald', icon: Recycle },
    { id: 2, title: 'Consistency', description: 'Maintain a 5-day login streak', progress: 3, total: 5, unit: 'days', rewardCredits: 20, color: 'orange', icon: Flame },
    { id: 3, title: 'First Sale', description: 'Sell your first recycled product', progress: 0, total: 1, unit: 'items', rewardCredits: 100, color: 'violet', icon: Award }
];

const StatusBadge = ({ status }) => {
    const colors = { listed: 'bg-blue-500/10 text-blue-400', pickedup: 'bg-amber-500/10 text-amber-400', recycled: 'bg-emerald-500/10 text-emerald-400', done: 'bg-teal-500/10 text-teal-400', sold: 'bg-purple-500/10 text-purple-400', assigned: 'bg-violet-500/10 text-violet-400', donated: 'bg-rose-500/10 text-rose-400' };
    return <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${colors[status] || 'bg-stone-500/10 text-stone-400'}`}>{status}</span>;
};

const EmptyState = ({ icon: Icon, message, sub, cta, ctaLink, t }) => (
    <div className={`py-16 text-center space-y-4 rounded-3xl border ${t('bg-white/[0.02] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
        <Icon size={36} className={t('text-white/10', 'text-stone-300')} style={{ margin: '0 auto' }} />
        <p className={`font-bold ${t('text-white/30', 'text-stone-400')}`}>{message}</p>
        {sub && <p className={`text-sm ${t('text-white/15', 'text-stone-300')}`}>{sub}</p>}
        {cta && ctaLink && (
            <Link to={ctaLink}>
                <button className="mt-2 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all mx-auto">
                    <PlusCircle size={16} />{cta}
                </button>
            </Link>
        )}
    </div>
);

const ProfilePage = () => {
    const { user, role, signOut, updateProfile } = useAuth();
    const { wasteListings, products, notifications } = useData();
    const { isDark, t } = useT();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('overview');
    const [editing, setEditing] = useState(false);
    const [editData, setEditData] = useState({ name: user?.name || '', location: user?.location || '' });

    if (!user) return null;

    // ── Real data derivations ──
    const myListings = wasteListings.filter(l => l.sellerId === user.uid);
    const myPickups = wasteListings.filter(l => l.recyclerId === user.uid);
    const myProducts = products.filter(p => p.recyclerId === user.uid);
    const myPurchases = products.filter(p => p.buyerId === user.uid);
    const myDonations = products.filter(p => p.ngoId === user.uid && p.status === 'donated');

    const totalWasteKg = myListings.reduce((a, l) => a + (parseFloat(l.quantity) || 0), 0);
    const co2Saved = Math.round(totalWasteKg * 0.5);
    const totalEarnings = myListings.filter(l => l.offeredPrice).reduce((a, l) => a + l.offeredPrice, 0);
    const recyclerEarnings = myProducts.filter(p => p.status === 'sold' || p.status === 'sold_fmcg').reduce((a, p) => a + (p.fmcgPrice || p.price || 0), 0);
    const buyerSpent = myPurchases.reduce((a, p) => a + (p.price || 0), 0);
    const buyerCo2 = myPurchases.reduce((a, p) => a + (p.ecoImpact || 0), 0);
    const carbonCredits = Math.round(buyerCo2 * 20);
    const donatedKg = myDonations.reduce((a, p) => a + (p.ecoImpact || 0), 0);

    const handleSaveProfile = () => {
        updateProfile(editData);
        setEditing(false);
    };

    const handleLogout = () => { signOut(); navigate('/'); };

    // Role-specific stats — all from real data
    const roleStats = {
        seller: [
            { value: totalWasteKg, label: 'Waste Listed', suffix: ' kg', icon: Scale, color: '#34d399' },
            { value: totalEarnings, label: 'Total Earned', prefix: '₹', icon: TrendingUp, color: '#a78bfa' },
            { value: myListings.length, label: 'Active Listings', icon: Package, color: '#22d3ee' },
            { value: co2Saved, label: 'CO₂ Saved', suffix: ' kg', icon: Leaf, color: '#2dd4bf' },
        ],
        recycler: [
            { value: myPickups.reduce((a, l) => a + (parseFloat(l.quantity) || 0), 0), label: 'Waste Collected', suffix: ' kg', icon: Truck, color: '#34d399' },
            { value: myProducts.length, label: 'Products Created', icon: Package, color: '#a78bfa' },
            { value: recyclerEarnings, label: 'Sales Earned', prefix: '₹', icon: TrendingUp, color: '#22d3ee' },
            { value: myPickups.length, label: 'Pickups Done', icon: Truck, color: '#fb923c' },
        ],
        buyer: [
            { value: myPurchases.length, label: 'Products Purchased', icon: ShoppingCart, color: '#a78bfa' },
            { value: buyerSpent, label: 'Total Spent', prefix: '₹', icon: CircleDollarSign, color: '#34d399' },
            { value: buyerCo2, label: 'Waste Saved', suffix: ' kg', icon: Leaf, color: '#22d3ee' },
            { value: carbonCredits, label: 'Carbon Credits', icon: Recycle, color: '#2dd4bf' },
        ],
        ngo: [
            { value: myDonations.length, label: 'Items Claimed', icon: Heart, color: '#f472b6' },
            { value: donatedKg, label: 'Goods Received', suffix: ' kg', icon: Package, color: '#34d399' },
            { value: 0, label: 'Communities Served', icon: Users, color: '#a78bfa' },
            { value: 0, label: 'Active Requests', icon: Truck, color: '#22d3ee' },
        ],
    };

    const stats = roleStats[role] || roleStats.seller;
    const ROLE_COLORS = { seller: 'from-emerald-500 to-green-600', recycler: 'from-cyan-500 to-teal-600', buyer: 'from-violet-500 to-purple-600', ngo: 'from-rose-500 to-pink-600' };
    const tabs = role === 'seller' ? ['overview', 'rewards', 'listings', 'earnings']
        : role === 'recycler' ? ['overview', 'rewards', 'pickups', 'products']
            : role === 'buyer' ? ['overview', 'rewards', 'purchases', 'credits']
                : ['overview', 'rewards', 'donations', 'impact'];

    return (
        <div className="space-y-0 animate-fade-in -mx-4 md:-mx-6">
            {/* Cover + Avatar */}
            <section className={`relative h-48 md:h-56 bg-gradient-to-r ${ROLE_COLORS[role]} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10" />
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />
            </section>

            {/* Profile Header */}
            <section className={`relative -mt-16 px-4 md:px-8 lg:px-12 pb-6 ${t('', '')}`}>
                <div className="flex flex-col md:flex-row items-start md:items-end gap-4">
                    <div className={`w-28 h-28 rounded-3xl flex items-center justify-center text-4xl font-black text-white bg-gradient-to-br ${ROLE_COLORS[role]} border-4 shadow-xl ${t('border-[#0a0a0a]', 'border-white')}`}>
                        {user.avatar ? <img src={user.avatar} alt="" className="w-full h-full rounded-3xl object-cover" /> : user.name?.charAt(0)}
                    </div>
                    <div className="flex-grow">
                        {editing ? (
                            <div className="space-y-2 animate-fade-in">
                                <input value={editData.name} onChange={e => setEditData({ ...editData, name: e.target.value })}
                                    className={`text-lg font-black px-3 py-1.5 rounded-xl border w-full max-w-xs ${t('bg-white/5 border-white/10 text-white', 'bg-white border-stone-200')}`} />
                                <input value={editData.location} onChange={e => setEditData({ ...editData, location: e.target.value })} placeholder="Location"
                                    className={`text-sm px-3 py-1.5 rounded-xl border w-full max-w-xs ${t('bg-white/5 border-white/10 text-white', 'bg-white border-stone-200')}`} />
                                <div className="flex gap-2">
                                    <button onClick={handleSaveProfile} className="px-4 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg">Save</button>
                                    <button onClick={() => setEditing(false)} className={`px-4 py-1.5 text-xs font-bold rounded-lg ${t('text-white/40 hover:bg-white/5', 'text-stone-500 hover:bg-stone-100')}`}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <>
                                <div className="flex items-center gap-3 flex-wrap">
                                    <h1 className={`text-2xl font-black ${t('text-white', 'text-stone-900')}`}>{user.name}</h1>
                                    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full bg-gradient-to-r ${ROLE_COLORS[role]} text-white`}>{role}</span>
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${t('bg-emerald-500/10 text-emerald-400', 'bg-emerald-50 text-emerald-600')}`}><Shield size={10} /> Verified</span>
                                </div>
                                <div className={`flex items-center gap-4 mt-2 text-xs font-medium ${t('text-white/40', 'text-stone-500')}`}>
                                    {user.location && <span className="flex items-center gap-1"><MapPin size={12} />{user.location}</span>}
                                    <span className="flex items-center gap-1"><Calendar size={12} />Joined {new Date(user.joinedAt).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span>
                                </div>
                            </>
                        )}
                    </div>
                    {!editing && (
                        <button onClick={() => setEditing(true)} className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold transition-colors ${t('bg-white/5 border-white/10 text-white/60 hover:bg-white/10', 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50')}`}>
                            <Edit3 size={14} /> Edit Profile
                        </button>
                    )}
                </div>
            </section>

            {/* Stats Row */}
            <section className="px-4 md:px-8 lg:px-12 pb-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {stats.map((s, i) => (
                        <RollingNumberCard key={i} value={s.value} label={s.label} prefix={s.prefix} suffix={s.suffix} icon={s.icon} glowColor={s.color} delay={i * 100} />
                    ))}
                </div>
            </section>

            {/* Eco Score + Streak + Credits */}
            <section className="px-4 md:px-8 lg:px-12 pb-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <ScrollReveal>
                        <div className={`rounded-3xl border p-6 flex items-center gap-6 h-full ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                            <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'} strokeWidth="3" />
                                    <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#34d399" strokeWidth="3" strokeDasharray={`${user.ecoScore}, 100`} strokeLinecap="round" />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center"><span className="text-xl md:text-2xl font-black text-emerald-400">{user.ecoScore}</span></div>
                            </div>
                            <div>
                                <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${t('text-white/30', 'text-stone-400')}`}>Eco Score</p>
                                <p className={`text-xs md:text-sm font-medium ${t('text-white/50', 'text-stone-500')}`}>
                                    {co2Saved > 0
                                        ? <>Saved <span className="font-black text-emerald-400">{co2Saved}kg CO₂</span> 🌱</>
                                        : <>Start listing waste! 🌱</>}
                                </p>
                            </div>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={100}>
                        <div className="h-full">
                            <StreakCounter currentStreak={Math.max(1, user.streak || 0)} milestone={7} />
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={200}>
                        <div className="h-full">
                            <CreditsWidget credits={carbonCredits || (user.ecoScore * 2) || 0} nextLevel={500} label="Carbon Credits" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Impact Card */}
            <section className="px-4 md:px-8 lg:px-12 pb-6">
                <ScrollReveal>
                    <div className={`rounded-3xl border p-6 bg-gradient-to-r ${t('from-emerald-900/20 to-teal-900/10 border-emerald-500/10', 'from-emerald-50 to-teal-50 border-emerald-200')}`}>
                        <div className="flex items-center gap-3">
                            <Leaf size={20} className="text-emerald-400" />
                            <div>
                                <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>🌍 Your Impact</p>
                                <p className={`text-xs font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>
                                    {role === 'seller' && (totalWasteKg > 0
                                        ? `You've saved ${totalWasteKg}kg from going to landfill and earned ₹${totalEarnings} along the way!`
                                        : `List your first waste item to start making an impact! 🌿`)}
                                    {role === 'recycler' && (myPickups.length > 0
                                        ? `You've collected ${myPickups.reduce((a, l) => a + (parseFloat(l.quantity) || 0), 0)}kg of waste and created ${myProducts.length} recycled products!`
                                        : `Browse the waste feed to collect your first pickup! ♻️`)}
                                    {role === 'buyer' && (myPurchases.length > 0
                                        ? `Your eco-purchases have saved ${buyerCo2}kg of waste from landfills. You've earned ${carbonCredits} carbon credits!`
                                        : `Buy your first eco-product to start earning carbon credits! 🛒`)}
                                    {role === 'ngo' && (myDonations.length > 0
                                        ? `Your organization has received ${donatedKg}kg of donated goods!`
                                        : `Claim your first donation from the NGO panel! 💚`)}
                                </p>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* Tabs */}
            <section className="px-4 md:px-8 lg:px-12 pb-2">
                <div className={`flex gap-1 rounded-2xl p-1 border ${t('bg-white/[0.03] border-white/[0.06]', 'bg-stone-100 border-stone-200')}`}>
                    {tabs.map(tab => (
                        <button key={tab} onClick={() => setActiveTab(tab)}
                            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold capitalize transition-all ${activeTab === tab ? `bg-gradient-to-r ${ROLE_COLORS[role]} text-white shadow-lg` : t('text-white/30 hover:text-white/50 hover:bg-white/5', 'text-stone-500 hover:text-stone-700 hover:bg-white')}`}>
                            {tab}
                        </button>
                    ))}
                </div>
            </section>

            {/* Tab Content */}
            <section className="px-4 md:px-8 lg:px-12 py-6 animate-fade-in">
                {/* REWARDS TAB (Challenges + Badges) */}
                {activeTab === 'rewards' && (
                    <div className="space-y-8">
                        {/* Weekly Challenges */}
                        <div>
                            <h3 className={`text-lg font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Weekly Challenges</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                {WEEKLY_CHALLENGES.map((challenge, i) => (
                                    <ScrollReveal key={challenge.id} delay={i * 80}>
                                        <ChallengeCard challenge={challenge} />
                                    </ScrollReveal>
                                ))}
                            </div>
                        </div>

                        {/* Badges */}
                        <div>
                            <h3 className={`text-lg font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Your Badges</h3>
                            {(user.badges || []).length === 0 && (
                                <div className={`py-8 text-center rounded-2xl border mb-4 ${t('bg-white/[0.02] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
                                    <p className={`text-sm font-medium ${t('text-white/30', 'text-stone-400')}`}>Start your journey — list your first waste item! 🌱</p>
                                </div>
                            )}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                {ALL_BADGES.map((badge, i) => {
                                    const earned = (user.badges || []).includes(badge.id);
                                    return (
                                        <ScrollReveal key={badge.id} delay={i * 80}>
                                            <div className={`p-5 rounded-2xl border text-center space-y-2 transition-all ${earned ? t('bg-white/[0.04] border-white/[0.08]', 'bg-white border-stone-200 shadow-sm') : t('bg-white/[0.01] border-white/[0.03] opacity-40', 'bg-stone-50 border-stone-100 opacity-40')}`}>
                                                <span className="text-3xl">{badge.icon}</span>
                                                <p className={`text-xs font-black ${t('text-white', 'text-stone-900')}`}>{badge.name}</p>
                                                <p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{badge.desc}</p>
                                                {earned && <span className="inline-block text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400">Earned ✓</span>}
                                            </div>
                                        </ScrollReveal>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}

                {/* OVERVIEW — recent activity from real data */}
                {activeTab === 'overview' && (
                    <div className="space-y-4">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Recent Activity</h3>
                        {role === 'seller' && (myListings.length === 0
                            ? <EmptyState icon={Package} message="No waste listed yet!" sub="Be the first to list waste and earn 🌿" cta="List Waste" ctaLink="/seller/list" t={t} />
                            : myListings.slice(0, 3).map(l => (
                                <div key={l.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{l.itemName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{l.quantity} {l.unit} · {l.category}</p></div>
                                    <div className="flex items-center gap-3">{l.offeredPrice > 0 && <span className={`text-sm font-black ${t('text-emerald-400', 'text-emerald-600')}`}>₹{l.offeredPrice}</span>}<StatusBadge status={l.status} /></div>
                                </div>
                            ))
                        )}
                        {role === 'recycler' && (myPickups.length === 0
                            ? <EmptyState icon={Truck} message="No pickups yet!" sub="Browse the waste feed to find items to collect 🚛" cta="Browse Feed" ctaLink="/recycler/feed" t={t} />
                            : myPickups.slice(0, 3).map(l => (
                                <div key={l.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{l.itemName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>Pickup: {l.quantity} {l.unit}</p></div>
                                    <StatusBadge status={l.status} />
                                </div>
                            ))
                        )}
                        {role === 'buyer' && (myPurchases.length === 0
                            ? <EmptyState icon={ShoppingCart} message="No purchases yet!" sub="Visit the marketplace to find eco-products 🛒" cta="Browse Marketplace" ctaLink="/marketplace" t={t} />
                            : myPurchases.slice(0, 3).map(p => (
                                <div key={p.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{p.productName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>CO₂ saved: {p.ecoImpact || 0}kg</p></div>
                                    <span className={`text-sm font-black ${t('text-violet-400', 'text-violet-600')}`}>₹{p.price}</span>
                                </div>
                            ))
                        )}
                        {role === 'ngo' && (myDonations.length === 0
                            ? <EmptyState icon={Heart} message="No donations claimed yet!" sub="Visit the NGO panel to claim available products 💚" cta="NGO Panel" ctaLink="/ngo" t={t} />
                            : myDonations.slice(0, 3).map(d => (
                                <div key={d.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{d.productName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{d.ecoImpact || 0}kg saved</p></div>
                                    <span className={`text-sm font-bold ${t('text-rose-400', 'text-rose-600')}`}>₹{d.price} value</span>
                                </div>
                            ))
                        )}
                    </div>
                )}

                {/* SELLER: Listings */}
                {activeTab === 'listings' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>All Listings</h3>
                        {myListings.length === 0
                            ? <EmptyState icon={Package} message="No waste listed yet!" sub="Be the first 🌿" cta="List Waste" ctaLink="/seller/list" t={t} />
                            : myListings.map(l => (
                                <div key={l.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{l.itemName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{l.quantity} {l.unit} · {l.category}</p></div>
                                    <div className="flex items-center gap-3">{l.offeredPrice > 0 && <span className={`text-sm font-black ${t('text-emerald-400', 'text-emerald-600')}`}>₹{l.offeredPrice}</span>}<StatusBadge status={l.status} /></div>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* SELLER: Earnings */}
                {activeTab === 'earnings' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Earnings History</h3>
                        {myListings.filter(l => l.offeredPrice > 0).length === 0
                            ? <EmptyState icon={TrendingUp} message="No earnings yet!" sub="List waste and accept offers to start earning 💰" cta="List Waste" ctaLink="/seller/list" t={t} />
                            : <>
                                {myListings.filter(l => l.offeredPrice > 0).map((l, i) => (
                                    <div key={l.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                        <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{l.itemName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{l.category} · {l.quantity} {l.unit}</p></div>
                                        <span className="text-sm font-black text-emerald-400">+₹{l.offeredPrice}</span>
                                    </div>
                                ))}
                                <div className={`p-4 rounded-2xl border-2 border-dashed flex items-center justify-between ${t('border-emerald-500/20', 'border-emerald-200')}`}>
                                    <span className={`text-sm font-bold ${t('text-white/40', 'text-stone-500')}`}>Lifetime Total</span>
                                    <span className="text-xl font-black text-emerald-400">₹{totalEarnings}</span>
                                </div>
                            </>
                        }
                    </div>
                )}

                {/* RECYCLER: Pickups */}
                {activeTab === 'pickups' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Active Pickups</h3>
                        {myPickups.length === 0
                            ? <EmptyState icon={Truck} message="No pickups assigned yet!" sub="Browse the waste feed to find items to collect 🚛" cta="Browse Feed" ctaLink="/recycler/feed" t={t} />
                            : myPickups.map((p, i) => (
                                <div key={p.id} className={`p-5 rounded-2xl border ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div className="flex justify-between items-start">
                                        <div><p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{p.itemName}</p><p className={`text-[10px] font-medium mt-1 ${t('text-white/30', 'text-stone-400')}`}>From: {p.sellerName} · {p.location}</p></div>
                                        <StatusBadge status={p.status} />
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* RECYCLER: Products */}
                {activeTab === 'products' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>My Products</h3>
                        {myProducts.length === 0
                            ? <EmptyState icon={Package} message="No products created yet!" sub="Mark collected waste as recycled, then create a product ♻️" t={t} />
                            : <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {myProducts.map((p, i) => (
                                    <div key={p.id} className={`p-5 rounded-2xl border ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{p.productName}</p>
                                        <div className="flex items-center justify-between mt-2">
                                            <span className="text-lg font-black text-teal-400">₹{p.price}</span>
                                            <StatusBadge status={p.status} />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        }
                    </div>
                )}

                {/* BUYER: Purchases */}
                {activeTab === 'purchases' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Purchase History</h3>
                        {myPurchases.length === 0
                            ? <EmptyState icon={ShoppingCart} message="No purchases yet!" sub="Visit the marketplace to find eco-products 🛒" cta="Browse Marketplace" ctaLink="/marketplace" t={t} />
                            : myPurchases.map(p => (
                                <div key={p.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{p.productName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>CO₂ saved: {p.ecoImpact || 0}kg</p></div>
                                    <span className={`text-sm font-black ${t('text-violet-400', 'text-violet-600')}`}>₹{p.price}</span>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* BUYER: Carbon Credits */}
                {activeTab === 'credits' && (
                    <div className="space-y-4">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Carbon Credits</h3>
                        <div className={`p-6 rounded-3xl border text-center ${t('bg-gradient-to-b from-emerald-900/20 to-transparent border-emerald-500/10', 'bg-gradient-to-b from-emerald-50 to-white border-emerald-200')}`}>
                            <p className="text-5xl font-black text-emerald-400">{carbonCredits}</p>
                            <p className={`text-[10px] font-bold uppercase tracking-widest mt-2 ${t('text-white/30', 'text-stone-400')}`}>Total Carbon Credits Earned</p>
                            <p className={`text-xs font-medium mt-3 ${t('text-white/40', 'text-stone-500')}`}>Each eco-purchase earns credits. 100 credits = 1 tree planted 🌳</p>
                        </div>
                        {myPurchases.length === 0
                            ? <p className={`text-sm text-center font-medium py-4 ${t('text-white/20', 'text-stone-400')}`}>Buy eco-products to start earning credits! 🛒</p>
                            : myPurchases.map(p => (
                                <div key={p.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{p.productName}</p></div>
                                    <span className="text-sm font-black text-emerald-400">+{Math.round((p.ecoImpact || 0) * 20)} credits</span>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* NGO: Donations */}
                {activeTab === 'donations' && (
                    <div className="space-y-3">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Donation History</h3>
                        {myDonations.length === 0
                            ? <EmptyState icon={Heart} message="No donations claimed yet!" sub="Visit the NGO panel to claim available products 💚" cta="NGO Panel" ctaLink="/ngo" t={t} />
                            : myDonations.map(d => (
                                <div key={d.id} className={`p-4 rounded-2xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                    <div><p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{d.productName}</p><p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{d.ecoImpact || 0}kg saved</p></div>
                                    <span className={`text-sm font-bold ${t('text-rose-400', 'text-rose-600')}`}>₹{d.price} value</span>
                                </div>
                            ))
                        }
                    </div>
                )}

                {/* NGO: Impact Report */}
                {activeTab === 'impact' && (
                    <div className="space-y-4">
                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Impact Report</h3>
                        <div className={`p-6 rounded-3xl border text-center space-y-3 ${t('bg-gradient-to-b from-rose-900/20 to-transparent border-rose-500/10', 'bg-gradient-to-b from-rose-50 to-white border-rose-200')}`}>
                            <Heart size={32} className="text-rose-400 mx-auto" />
                            <p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{user.name}'s Impact</p>
                            <div className="grid grid-cols-3 gap-3 mt-4">
                                <div><p className="text-2xl font-black text-rose-400">{myDonations.length}</p><p className={`text-[9px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Items Claimed</p></div>
                                <div><p className="text-2xl font-black text-emerald-400">{donatedKg}kg</p><p className={`text-[9px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Distributed</p></div>
                                <div><p className="text-2xl font-black text-violet-400">{Math.round(donatedKg * 20)}</p><p className={`text-[9px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-400')}`}>Credits Earned</p></div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Logout */}
            <section className="px-4 md:px-8 lg:px-12 pb-12">
                <button onClick={handleLogout} className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl border text-sm font-bold transition-colors ${t('border-red-500/20 text-red-400 hover:bg-red-500/10', 'border-red-200 text-red-500 hover:bg-red-50')}`}>
                    <LogOut size={16} /> Sign Out
                </button>
            </section>
        </div>
    );
};

export default ProfilePage;
