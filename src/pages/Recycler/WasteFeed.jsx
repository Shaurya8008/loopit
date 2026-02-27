import React, { useState } from 'react';
import { Search, Truck, DollarSign, MapPin, Package, Sparkles, X } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import SkeletonCard from '../../components/SkeletonCard';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useT } from '../../utils/theme';

const CATEGORY_COLORS = { Books: '#a78bfa', Plastic: '#22d3ee', Metal: '#94a3b8', Electronics: '#f472b6', Clothes: '#fb923c', Glass: '#34d399', Other: '#a1a1aa' };

const WasteFeed = () => {
    const { wasteListings, setWasteListings, addNotification, isLoading } = useData();
    const { user } = useAuth();
    const { addToast } = useToast();
    const { isDark, t } = useT();
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [offerModal, setOfferModal] = useState(null);
    const [offerPrice, setOfferPrice] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const listedWaste = wasteListings.filter(l => l.status === 'listed');
    const filtered = listedWaste.filter(l => {
        const matchCat = categoryFilter === 'All' || l.category === categoryFilter;
        const matchSearch = !searchQuery || l.itemName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });
    const categories = ['All', ...new Set(wasteListings.map(l => l.category))];

    const handleOffer = async () => {
        if (!offerPrice || !offerModal) return;
        setSubmitting(true);
        try {
            await new Promise((r, reject) => {
                if (Math.random() < 0.05) setTimeout(() => reject(new Error("Network Error")), 600);
                else setTimeout(r, 600);
            });
            setWasteListings(prev => prev.map(l => l.id === offerModal.id ? { ...l, status: 'assigned', recyclerId: user.uid, offeredPrice: parseFloat(offerPrice) } : l));
            addNotification(offerModal.sellerId, `Recycler offered ₹${offerPrice} for your ${offerModal.itemName}`, 'offer', offerModal.id);
            addToast("Offer submitted successfully!", "success");
            setSubmitting(false);
            setOfferModal(null); setOfferPrice('');
        } catch (err) {
            setSubmitting(false);
            addToast("Connection lost. Check your internet.", "error");
        }
    };

    const inputCls = `w-full pl-9 pr-3 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/80 placeholder:text-white/20 focus:border-cyan-500/50', 'bg-white border-stone-200 text-stone-800 placeholder:text-stone-400 focus:border-cyan-500')}`;

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-cyan-50 to-white')}`} />
                <div className={`absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-cyan-900/15', 'bg-cyan-200/30')}`} />
                {isDark && <FloatingParticles particleCount={35} particleSize={1.2} particleOpacity={0.3} particleColor="#22d3ee" mouseGravity="repel" mouseInfluence={100} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-cyan-300', 'bg-cyan-50 border-cyan-200 text-cyan-700')}`}><Sparkles size={12} /> Recycler</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Waste Feed</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Find and collect waste from sellers near you.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-5 border-y transition-colors ${t('bg-[#0e0e0e] border-white/5', 'bg-stone-50 border-stone-200')}`}>
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-grow">
                        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${t('text-white/20', 'text-stone-400')}`} size={16} />
                        <input type="text" placeholder="Search waste items..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className={inputCls} />
                    </div>
                    <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
                        className={`px-4 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/70', 'bg-white border-stone-200 text-stone-700')}`}>
                        {categories.map(c => <option key={c} value={c} className={t('bg-stone-900', '')}>{c}</option>)}
                    </select>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[60vh] transition-colors ${t('bg-[#0a0a0a]', 'bg-white')}`}>
                <div className="max-w-6xl mx-auto">
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <SkeletonCard count={6} />
                        </div>
                    ) : filtered.length === 0 ? (
                        <ScrollReveal>
                            <div className="py-24 text-center space-y-4 flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}><Truck size={36} className={t('text-white/20', 'text-stone-300')} /></div>
                                <p className={`text-xl font-bold ${t('text-white/40', 'text-stone-400')}`}>No waste available yet. Check back soon! 🌿</p>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filtered.map((item, i) => (
                                <ScrollReveal key={item.id} delay={i * 80}>
                                    <div className={`group rounded-3xl border transition-all duration-500 overflow-hidden ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10', 'bg-white border-stone-100 hover:shadow-xl hover:-translate-y-1 shadow-sm')}`}>
                                        <div className={`h-40 flex items-center justify-center overflow-hidden ${t('bg-white/[0.02]', 'bg-stone-100')}`}>
                                            {item.photoURL ? <img src={item.photoURL} alt={item.itemName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <Package size={40} className={t('text-white/10', 'text-stone-300')} />}
                                        </div>
                                        <div className="p-6 space-y-4">
                                            <div>
                                                <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{item.itemName}</h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg" style={{ backgroundColor: `${CATEGORY_COLORS[item.category]}15`, color: CATEGORY_COLORS[item.category] }}>{item.category}</span>
                                                    <span className={`text-xs font-medium ${t('text-white/20', 'text-stone-400')}`}>{item.quantity} {item.unit}</span>
                                                </div>
                                            </div>
                                            <div className={`flex items-center gap-3 text-xs font-medium ${t('text-white/20', 'text-stone-400')}`}><MapPin size={12} /> {item.location}</div>
                                            <button onClick={() => setOfferModal(item)} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2"><DollarSign size={14} /> Make Offer</button>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {offerModal && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
                    <div className={`rounded-3xl p-8 max-w-md w-full border shadow-2xl space-y-6 ${t('bg-stone-900 border-white/10', 'bg-white border-stone-200')}`}>
                        <div className="flex items-center justify-between">
                            <h3 className={`text-xl font-black ${t('text-white', 'text-stone-900')}`}>Make an Offer</h3>
                            <button onClick={() => setOfferModal(null)} className={`p-2 rounded-xl transition-colors ${t('hover:bg-white/10 text-white/40', 'hover:bg-stone-100 text-stone-400')}`}><X size={18} /></button>
                        </div>
                        <p className={`text-sm font-medium ${t('text-white/30', 'text-stone-400')}`}><span className={`font-bold ${t('text-white/60', 'text-stone-700')}`}>{offerModal.itemName}</span> · {offerModal.quantity} {offerModal.unit} · {offerModal.condition}</p>
                        <div>
                            <label className={`text-[10px] font-bold uppercase tracking-widest block mb-2 ${t('text-white/30', 'text-stone-400')}`}>Your Price (₹)</label>
                            <input type="number" value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} placeholder="Enter amount" autoFocus
                                className={`w-full px-4 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/80 focus:border-cyan-500/50', 'bg-stone-50 border-stone-200 text-stone-800 focus:border-cyan-500')}`} />
                        </div>
                        <button onClick={handleOffer} disabled={!offerPrice || submitting} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100 flex justify-center items-center">
                            {submitting ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : "Submit Offer"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WasteFeed;
