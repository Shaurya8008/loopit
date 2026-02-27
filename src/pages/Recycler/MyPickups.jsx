import React from 'react';
import { Truck, Check, Package, Play, Sparkles } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import SkeletonCard from '../../components/SkeletonCard';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const MyPickups = () => {
    const { wasteListings, setWasteListings, addNotification, isLoading } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const myPickups = wasteListings.filter(l => l.recyclerId === user.uid);

    const updateStatus = (id, status) => {
        setWasteListings(prev => prev.map(l => l.id === id ? { ...l, status } : l));
        const listing = wasteListings.find(l => l.id === id);
        if (listing) addNotification(listing.sellerId, `Your ${listing.itemName} status updated to ${status}`, 'status', id);
    };

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-amber-50 to-white')}`} />
                <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-amber-900/10', 'bg-amber-200/30')}`} />
                {isDark && <FloatingParticles particleCount={25} particleSize={1} particleOpacity={0.2} particleColor="#f59e0b" mouseGravity="repel" mouseInfluence={80} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-amber-300', 'bg-amber-50 border-amber-200 text-amber-700')}`}><Sparkles size={12} /> Recycler</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>My Pickups</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Manage your assigned pickups.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[60vh] transition-colors ${t('bg-[#0e0e0e]', 'bg-stone-50')}`}>
                <div className="max-w-4xl mx-auto">
                    {isLoading ? (
                        <div className="space-y-5">
                            <SkeletonCard count={3} />
                        </div>
                    ) : myPickups.length === 0 ? (
                        <ScrollReveal>
                            <div className="py-24 text-center space-y-4 flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}><Truck size={36} className={t('text-white/20', 'text-stone-300')} /></div>
                                <p className={`text-xl font-bold ${t('text-white/40', 'text-stone-400')}`}>No pickups assigned yet. Browse the feed to find waste! 🚛</p>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="space-y-5">
                            {myPickups.map((item, i) => (
                                <ScrollReveal key={item.id} delay={i * 80}>
                                    <div className={`rounded-3xl border overflow-hidden transition-all ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]', 'bg-white border-stone-200 shadow-sm hover:shadow-lg')}`}>
                                        <div className="flex flex-col md:flex-row">
                                            <div className={`md:w-40 h-32 md:h-auto flex-shrink-0 flex items-center justify-center overflow-hidden ${t('bg-white/[0.02]', 'bg-stone-100')}`}>
                                                {item.photoURL ? <img src={item.photoURL} alt={item.itemName} className="w-full h-full object-cover" /> : <Package size={32} className={t('text-white/10', 'text-stone-300')} />}
                                            </div>
                                            <div className="flex-grow p-6">
                                                <div className="flex items-start justify-between mb-4">
                                                    <div>
                                                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{item.itemName}</h3>
                                                        <p className={`text-xs font-medium ${t('text-white/30', 'text-stone-400')}`}>{item.category} · {item.quantity} {item.unit} · ₹{item.offeredPrice}</p>
                                                    </div>
                                                    <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg" style={{
                                                        backgroundColor: item.status === 'assigned' ? '#a78bfa15' : item.status === 'pickedup' ? '#22d3ee15' : '#34d39915',
                                                        color: item.status === 'assigned' ? '#a78bfa' : item.status === 'pickedup' ? '#22d3ee' : '#34d399'
                                                    }}>{item.status}</span>
                                                </div>
                                                <div className="flex gap-3 flex-wrap">
                                                    {item.status === 'assigned' && <button onClick={() => updateStatus(item.id, 'pickedup')} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all"><Truck size={14} /> Mark as Picked Up</button>}
                                                    {item.status === 'pickedup' && <button onClick={() => updateStatus(item.id, 'recycled')} className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all"><Play size={14} /> Start Recycling</button>}
                                                    {item.status === 'recycled' && <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 text-emerald-400 text-sm font-bold rounded-xl"><Check size={14} /> Recycling in progress</div>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default MyPickups;
