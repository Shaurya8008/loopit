import React from 'react';
import { Heart, Package, Leaf, Sparkles } from 'lucide-react';
import FloatingParticles from '../components/FloatingParticles';
import ScrollReveal from '../components/ScrollReveal';
import RollingNumberCard from '../components/RollingNumberCard';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useT } from '../utils/theme';

const NGOPanel = () => {
    const { products, setProducts } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const unclaimedOld = products.filter(p => p.status === 'listed' && (new Date() - new Date(p.createdAt)) > 7 * 86400000);
    const claimed = products.filter(p => p.status === 'donated' && p.ngoId === user.uid);
    const totalKg = claimed.reduce((a, p) => a + (p.ecoImpact || 0), 0);

    const handleClaim = (product) => {
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: 'donated', ngoId: user.uid } : p));
    };

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-pink-50 to-white')}`} />
                <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-pink-900/15', 'bg-pink-200/30')}`} />
                {isDark && <FloatingParticles particleCount={30} particleSize={1} particleOpacity={0.25} particleColor="#f472b6" mouseGravity="repel" mouseInfluence={80} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-pink-300', 'bg-pink-50 border-pink-200 text-pink-700')}`}><Sparkles size={12} /> NGO</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>NGO Panel</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Claim unsold products as donations.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-10 border-y transition-colors ${t('bg-[#0c0c0c] border-white/5', 'bg-white border-stone-200')}`}>
                <div className="max-w-4xl mx-auto grid grid-cols-2 gap-4">
                    <RollingNumberCard value={claimed.length} label="Products Received" icon={Package} glowColor="#f472b6" delay={0} />
                    <RollingNumberCard value={totalKg} label="KG Diverted" suffix=" kg" icon={Leaf} glowColor="#34d399" delay={150} />
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#0e0e0e]', 'bg-stone-50')}`}>
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><Heart size={20} className="text-pink-400" /> Available Donations</h2></ScrollReveal>
                    {unclaimedOld.length === 0 ? (
                        <ScrollReveal>
                            <div className={`py-16 text-center space-y-4 rounded-3xl border ${t('bg-white/[0.02] border-white/[0.04]', 'bg-white border-stone-200')}`}>
                                <Heart size={40} className={t('text-white/10', 'text-stone-300')} style={{ margin: '0 auto' }} />
                                <p className={`font-bold ${t('text-white/30', 'text-stone-400')}`}>No donations available right now.</p>
                                <p className={`text-sm ${t('text-white/15', 'text-stone-300')}`}>Products unsold for 7+ days become eligible.</p>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {unclaimedOld.map((product, i) => (
                                <ScrollReveal key={product.id} delay={i * 80}>
                                    <div className={`rounded-3xl border transition-all overflow-hidden ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06]', 'bg-white border-stone-100 hover:shadow-xl shadow-sm')}`}>
                                        <div className={`h-40 flex items-center justify-center overflow-hidden ${t('bg-white/[0.02]', 'bg-stone-100')}`}>
                                            {product.photoURL ? <img src={product.photoURL} alt={product.productName} className="w-full h-full object-cover" /> : <Package size={40} className={t('text-white/10', 'text-stone-300')} />}
                                        </div>
                                        <div className="p-6 space-y-3">
                                            <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{product.productName}</h3>
                                            <p className={`text-xs font-medium line-clamp-2 ${t('text-white/30', 'text-stone-400')}`}>{product.description}</p>
                                            <button onClick={() => handleClaim(product)} className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"><Heart size={14} /> Claim Donation</button>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 transition-colors ${t('bg-[#0a0a0a]', 'bg-white')}`}>
                <div className="max-w-6xl mx-auto">
                    <ScrollReveal><h2 className={`text-2xl font-black tracking-tight mb-6 flex items-center gap-2 ${t('text-white', 'text-stone-900')}`}><Package size={20} className="text-emerald-400" /> Claimed History</h2></ScrollReveal>
                    {claimed.length === 0 ? (
                        <p className={`text-sm font-medium py-8 text-center ${t('text-white/20', 'text-stone-400')}`}>No donations claimed yet.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {claimed.map((product, i) => (
                                <ScrollReveal key={product.id} delay={i * 80}>
                                    <div className={`rounded-2xl border p-5 flex items-center gap-4 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-stone-50 border-stone-200')}`}>
                                        <div className="w-14 h-14 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0"><Package size={24} className="text-emerald-400" /></div>
                                        <div>
                                            <h4 className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{product.productName}</h4>
                                            <p className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>{product.ecoImpact} kg saved · ₹{product.price} value</p>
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

export default NGOPanel;
