import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Hammer, Leaf, Check, ArrowRight, Sparkles } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const CreateProduct = () => {
    const { wasteListings, addProduct, addNotification } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const navigate = useNavigate();
    const recycledItems = wasteListings.filter(l => l.recyclerId === user.uid && l.status === 'recycled');
    const [formData, setFormData] = useState({ wasteId: '', productName: '', description: '', photoURL: '', price: '', category: 'Other' });
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);
    const selectedWaste = recycledItems.find(l => l.id === formData.wasteId);

    const handleSubmit = async (e) => {
        e.preventDefault(); setSubmitting(true);
        await new Promise(r => setTimeout(r, 800));
        const waste = selectedWaste;
        addProduct({ recyclerId: user.uid, originalWasteId: waste.id, originalSellerId: waste.sellerId, productName: formData.productName, description: formData.description || `Made from ${waste.itemName}`, photoURL: formData.photoURL, price: parseFloat(formData.price), category: formData.category, status: 'pending_seller', ecoImpact: parseFloat(waste.quantity) || 1, createdAt: new Date() });
        addNotification(waste.sellerId, `Your ${waste.itemName} became "${formData.productName}"! Buy it for ₹${formData.price}`, 'product', waste.id);
        setSubmitting(false); setSuccess(true);
    };

    const inputCls = `w-full px-4 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/80 placeholder:text-white/15 focus:border-purple-500/50', 'bg-white border-stone-200 text-stone-800 placeholder:text-stone-400 focus:border-purple-500')}`;
    const labelCls = `text-[10px] font-bold uppercase tracking-widest block mb-2 ${t('text-white/30', 'text-stone-400')}`;

    if (success) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center -mx-4 md:-mx-8 lg:-mx-12">
                <div className={`absolute inset-0 -z-10 ${t('bg-[#0a0a0a]', 'bg-purple-50')}`} />
                {isDark && <FloatingParticles particleCount={40} particleSize={1} particleOpacity={0.3} particleColor="#a78bfa" mouseGravity="repel" />}
                <ScrollReveal>
                    <div className="relative z-10 text-center space-y-6 max-w-md">
                        <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center ${t('bg-purple-500/20', 'bg-purple-100')}`}><Check size={40} className="text-purple-400" /></div>
                        <h2 className={`text-3xl font-black ${t('text-white', 'text-stone-900')}`}>Product Created! 🎉</h2>
                        <p className={`font-medium ${t('text-white/40', 'text-stone-500')}`}>The original seller has been notified.</p>
                        <button onClick={() => navigate('/marketplace')} className="px-8 py-3 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2 mx-auto">View in Marketplace <ArrowRight size={14} /></button>
                    </div>
                </ScrollReveal>
            </div>
        );
    }

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-purple-50 to-white')}`} />
                <div className={`absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-purple-900/15', 'bg-purple-200/30')}`} />
                {isDark && <FloatingParticles particleCount={25} particleSize={1} particleOpacity={0.2} particleColor="#a78bfa" mouseGravity="attract" mouseInfluence={80} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-purple-300', 'bg-purple-50 border-purple-200 text-purple-700')}`}><Sparkles size={12} /> Create</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Create Product</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Transform recycled waste into a marketplace product.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[60vh] transition-colors ${t('bg-[#0e0e0e]', 'bg-stone-50')}`}>
                <div className="max-w-2xl mx-auto">
                    {recycledItems.length === 0 ? (
                        <ScrollReveal>
                            <div className="py-24 text-center space-y-4 flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}><Hammer size={36} className={t('text-white/20', 'text-stone-300')} /></div>
                                <p className={`text-xl font-bold ${t('text-white/40', 'text-stone-400')}`}>No recycled waste yet</p>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <ScrollReveal>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className={`rounded-3xl border p-8 space-y-5 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
                                    <div><label className={labelCls}>Source Waste</label>
                                        <select required value={formData.wasteId} onChange={(e) => setFormData({ ...formData, wasteId: e.target.value })} className={inputCls}>
                                            <option value="" className={t('bg-stone-900', '')}>Select waste item...</option>
                                            {recycledItems.map(i => <option key={i.id} value={i.id} className={t('bg-stone-900', '')}>{i.itemName} ({i.quantity} {i.unit})</option>)}
                                        </select></div>
                                    {selectedWaste && (
                                        <div className={`border rounded-2xl p-4 flex items-center gap-3 ${t('bg-emerald-500/5 border-emerald-500/10', 'bg-emerald-50 border-emerald-200')}`}>
                                            <Leaf size={18} className="text-emerald-400 flex-shrink-0" />
                                            <p className="text-xs font-medium text-emerald-500">Eco Impact: <span className="font-bold">{selectedWaste.quantity} kg</span> diverted</p>
                                        </div>
                                    )}
                                    <div><label className={labelCls}>Product Name</label><input type="text" required value={formData.productName} onChange={(e) => setFormData({ ...formData, productName: e.target.value })} className={inputCls} placeholder="e.g. Handmade Paper Journal" /></div>
                                    <div><label className={labelCls}>Description</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className={`${inputCls} resize-none h-24`} placeholder="Made from..." /></div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div><label className={labelCls}>Price (₹)</label><input type="number" required value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} className={inputCls} placeholder="250" /></div>
                                        <div><label className={labelCls}>Photo URL</label><input type="url" value={formData.photoURL} onChange={(e) => setFormData({ ...formData, photoURL: e.target.value })} className={inputCls} placeholder="https://..." /></div>
                                    </div>
                                </div>
                                <button type="submit" disabled={submitting} className="w-full py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-bold rounded-2xl shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed">
                                    {submitting ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <><Hammer size={18} /> Create Product</>}
                                </button>
                            </form>
                        </ScrollReveal>
                    )}
                </div>
            </section>
        </div>
    );
};

export default CreateProduct;
