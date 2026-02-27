import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Upload, MapPin, Sparkles, Check, ArrowRight } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import WasteSuggestionCard from '../../components/WasteSuggestionCard';
import WasteScanner from '../../components/WasteScanner';
import wasteSuggestions from '../../data/wasteSuggestions';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const ListWaste = () => {
    const { addWasteListing } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ itemName: '', category: 'Books', quantity: '', unit: 'kg', condition: 'Good', photoURL: '', location: '' });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    const categories = ['Books', 'Plastic', 'Metal', 'Electronics', 'Clothes', 'Glass', 'Other'];

    const WASTE_TYPE_TO_CATEGORY = { plastic: 'Plastic', metal: 'Metal', paper: 'Books', glass: 'Glass', cardboard: 'Books', organic: 'Other', ewaste: 'Electronics', trash: 'Other' };

    const handleScanResult = (analysis) => {
        const cat = WASTE_TYPE_TO_CATEGORY[analysis.waste_type] || 'Other';
        setFormData(prev => ({
            ...prev,
            category: cat,
            condition: analysis.condition || prev.condition,
            itemName: prev.itemName || (analysis.waste_type?.charAt(0).toUpperCase() + analysis.waste_type?.slice(1) + ' waste'),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); setSubmitting(true);
        try {
            await addWasteListing({
                ...formData,
                sellerId: user.uid,
                sellerName: user.name,
                status: 'listed',
                createdAt: new Date()
            });
            setSubmitting(false);
            setSuccess(true);
        } catch (err) {
            setSubmitting(false);
            console.error("Submission failed", err);
        }
    };

    if (success) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center -mx-4 md:-mx-8 lg:-mx-12 px-4">
                <div className={`absolute inset-0 -z-10 ${t('bg-[#0a0a0a]', 'bg-emerald-50')}`} />
                {isDark && <FloatingParticles particleCount={40} particleSize={1} particleOpacity={0.3} particleColor="#34d399" mouseGravity="repel" />}
                <ScrollReveal>
                    <div className="relative z-10 text-center space-y-6 max-w-md">
                        <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${t('bg-emerald-500/20', 'bg-emerald-100')}`}><Check size={40} className="text-emerald-400" /></div>
                        <h2 className={`text-3xl font-black ${t('text-white', 'text-stone-900')}`}>Waste Listed! 🎉</h2>
                        <p className={`font-medium ${t('text-white/40', 'text-stone-500')}`}>Recyclers near you will make an offer soon.</p>
                        <div className="flex gap-3 justify-center pt-4">
                            <button onClick={() => { setSuccess(false); setFormData({ itemName: '', category: 'Books', quantity: '', unit: 'kg', condition: 'Good', photoURL: '', location: '' }); }}
                                className={`px-6 py-3 font-bold rounded-xl transition-all border ${t('bg-white/5 border-white/10 text-white/70 hover:bg-white/10', 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50')}`}>List More</button>
                            <button onClick={() => navigate('/seller/listings')}
                                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2">My Listings <ArrowRight size={14} /></button>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        );
    }

    const inputCls = `w-full px-4 py-3 border rounded-xl font-semibold text-sm outline-none transition-colors ${t('bg-white/[0.04] border-white/[0.06] text-white/80 placeholder:text-white/15 focus:border-emerald-500/50', 'bg-white border-stone-200 text-stone-800 placeholder:text-stone-400 focus:border-emerald-500')}`;
    const labelCls = `text-[10px] font-bold uppercase tracking-widest block mb-2 ${t('text-white/30', 'text-stone-400')}`;

    return (
        <div className="space-y-0 animate-fade-in">
            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden transition-colors`}>
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-emerald-50 to-white')}`} />
                <div className={`absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-emerald-900/15', 'bg-emerald-200/40')}`} />
                {isDark && <FloatingParticles particleCount={30} particleSize={1} particleOpacity={0.25} particleColor="#34d399" mouseGravity="repel" mouseInfluence={80} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-emerald-300', 'bg-emerald-50 border-emerald-200 text-emerald-700')}`}><Sparkles size={12} /> Seller</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>List Your Waste</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Turn your scrap into cash.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[60vh] transition-colors ${t('bg-[#0e0e0e]', 'bg-stone-50')}`}>
                <div className="max-w-2xl mx-auto">
                    <ScrollReveal>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* WasteVision AI Scanner */}
                            <WasteScanner onAnalysisComplete={handleScanResult} />

                            <div className={`rounded-3xl border p-8 space-y-5 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
                                <div><label className={labelCls}>Item Name</label><input type="text" required value={formData.itemName} onChange={(e) => setFormData({ ...formData, itemName: e.target.value })} className={inputCls} placeholder="e.g. Old textbooks, PET bottles" /></div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className={labelCls}>Category</label>
                                        <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className={inputCls}>
                                            {categories.map(c => <option key={c} value={c} className={t('bg-stone-900', '')}>{c}</option>)}
                                        </select></div>
                                    <div><label className={labelCls}>Condition</label>
                                        <div className="flex gap-2">
                                            {['Good', 'Average', 'Poor'].map(c => (
                                                <button key={c} type="button" onClick={() => setFormData({ ...formData, condition: c })}
                                                    className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all border ${formData.condition === c
                                                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                                        : t('bg-white/[0.03] text-white/30 border-white/[0.06] hover:bg-white/[0.06]', 'bg-stone-50 text-stone-400 border-stone-200 hover:bg-stone-100')}`}>{c}</button>
                                            ))}
                                        </div></div>
                                </div>

                                {/* Waste Suggestion Card */}
                                <WasteSuggestionCard suggestion={wasteSuggestions[formData.category]} />

                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className={labelCls}>Quantity</label><input type="number" required value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} className={inputCls} placeholder="e.g. 5" /></div>
                                    <div><label className={labelCls}>Unit</label>
                                        <div className="flex gap-2">
                                            {['kg', 'items'].map(u => (
                                                <button key={u} type="button" onClick={() => setFormData({ ...formData, unit: u })}
                                                    className={`flex-1 py-3 rounded-xl text-xs font-bold transition-all border ${formData.unit === u
                                                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                                                        : t('bg-white/[0.03] text-white/30 border-white/[0.06] hover:bg-white/[0.06]', 'bg-stone-50 text-stone-400 border-stone-200 hover:bg-stone-100')}`}>{u}</button>
                                            ))}
                                        </div></div>
                                </div>

                                <div><label className={labelCls}>Pickup Location</label>
                                    <div className="relative"><MapPin className={`absolute left-3 top-1/2 -translate-y-1/2 ${t('text-white/20', 'text-stone-400')}`} size={16} />
                                        <input type="text" required value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className={`${inputCls} pl-9`} placeholder="Street address or area name" /></div></div>

                                <div><label className={labelCls}>Photo URL (optional)</label>
                                    <div className="relative"><Upload className={`absolute left-3 top-1/2 -translate-y-1/2 ${t('text-white/20', 'text-stone-400')}`} size={16} />
                                        <input type="url" value={formData.photoURL} onChange={(e) => setFormData({ ...formData, photoURL: e.target.value })} className={`${inputCls} pl-9`} placeholder="https://..." /></div></div>
                            </div>

                            <button type="submit" disabled={submitting}
                                className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl shadow-xl shadow-emerald-500/20 hover:scale-[1.01] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed">
                                {submitting ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><PlusCircle size={18} /> List This Waste</>}
                            </button>
                        </form>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
};

export default ListWaste;
