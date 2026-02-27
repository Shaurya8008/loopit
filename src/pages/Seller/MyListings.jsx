import React from 'react';
import { Link } from 'react-router-dom';
import { Package, PlusCircle, Check, Sparkles, ArrowRight } from 'lucide-react';
import FloatingParticles from '../../components/FloatingParticles';
import ScrollReveal from '../../components/ScrollReveal';
import SkeletonCard from '../../components/SkeletonCard';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { useT } from '../../utils/theme';

const STATUS_STEPS = ['listed', 'assigned', 'pickedup', 'recycled', 'done'];
const STATUS_LABELS = ['Listed', 'Offer Received', 'Picked Up', 'Recycling', 'Done ✅'];
const STATUS_COLORS = ['#94a3b8', '#a78bfa', '#22d3ee', '#f59e0b', '#34d399'];

const StatusTracker = ({ status }) => {
    const ci = STATUS_STEPS.indexOf(status);
    return (
        <div className="flex items-center gap-1 w-full">
            {STATUS_STEPS.map((s, i) => (
                <div key={s} className="flex items-center flex-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black transition-all ${i <= ci ? 'shadow-lg' : 'bg-white/5 text-white/20'}`}
                        style={i <= ci ? { backgroundColor: `${STATUS_COLORS[i]}20`, color: STATUS_COLORS[i] } : {}}>
                        {i < ci ? <Check size={12} /> : i + 1}
                    </div>
                    {i < STATUS_STEPS.length - 1 && <div className={`flex-1 h-0.5 mx-1 rounded-full ${i < ci ? '' : 'bg-white/5'}`} style={i < ci ? { backgroundColor: STATUS_COLORS[i] } : {}} />}
                </div>
            ))}
        </div>
    );
};

const MyListings = () => {
    const { wasteListings, products, setProducts, isLoading } = useData();
    const { user } = useAuth();
    const { isDark, t } = useT();
    const myListings = wasteListings.filter(l => l.sellerId === user.uid);

    const handleAcceptProduct = (product) => {
        setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: 'sold', buyerId: user.uid } : p));
        alert(`🎉 You bought "${product.productName}" for ₹${product.price}!`);
    };

    return (
        <div className="space-y-0 animate-fade-in">
            <section className="relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 py-14 overflow-hidden">
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-purple-50 to-white')}`} />
                <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-purple-900/15', 'bg-purple-200/30')}`} />
                {isDark && <FloatingParticles particleCount={30} particleSize={1} particleOpacity={0.2} particleColor="#a78bfa" mouseGravity="repel" mouseInfluence={80} />}
                <div className="relative z-10">
                    <ScrollReveal>
                        <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 border ${t('bg-white/5 border-white/10 text-purple-300', 'bg-purple-50 border-purple-200 text-purple-700')}`}><Sparkles size={12} /> Seller</div>
                        <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>My Listings</h1>
                        <p className={`mt-2 font-medium ${t('text-white/40', 'text-stone-500')}`}>Track all your waste listings and incoming offers.</p>
                    </ScrollReveal>
                </div>
            </section>

            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[60vh] transition-colors ${t('bg-[#0e0e0e]', 'bg-stone-50')}`}>
                <div className="max-w-4xl mx-auto">
                    {isLoading ? (
                        <div className="space-y-6">
                            <SkeletonCard count={3} />
                        </div>
                    ) : myListings.length === 0 ? (
                        <ScrollReveal>
                            <div className="py-24 text-center space-y-5 flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}><Package size={36} className={t('text-white/20', 'text-stone-300')} /></div>
                                <p className={`text-xl font-bold ${t('text-white/40', 'text-stone-400')}`}>No waste listed yet! Be the first 🌿</p>
                                <Link to="/seller/list"><button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all"><PlusCircle size={16} /> List Waste</button></Link>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="space-y-6">
                            {myListings.map((listing, i) => {
                                const pendingProduct = products.find(p => p.originalWasteId === listing.id && p.status === 'pending_seller');
                                return (
                                    <ScrollReveal key={listing.id} delay={i * 80}>
                                        <div className={`rounded-3xl border overflow-hidden transition-all ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]', 'bg-white border-stone-200 shadow-sm hover:shadow-lg')}`}>
                                            <div className="flex flex-col md:flex-row">
                                                <div className={`md:w-48 h-36 md:h-auto flex-shrink-0 flex items-center justify-center overflow-hidden ${t('bg-white/[0.02]', 'bg-stone-100')}`}>
                                                    {listing.photoURL ? <img src={listing.photoURL} alt={listing.itemName} className="w-full h-full object-cover" /> : <Package size={40} className={t('text-white/10', 'text-stone-300')} />}
                                                </div>
                                                <div className="flex-grow p-6 space-y-4">
                                                    <div className="flex items-start justify-between">
                                                        <div>
                                                            <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{listing.itemName}</h3>
                                                            <p className={`text-xs font-medium ${t('text-white/30', 'text-stone-400')}`}>{listing.category} · {listing.quantity} {listing.unit} · {listing.condition}</p>
                                                        </div>
                                                        {listing.offeredPrice && <span className="text-xl font-black text-emerald-400">₹{listing.offeredPrice}</span>}
                                                    </div>
                                                    <StatusTracker status={listing.status} />
                                                    <div className={`flex items-center justify-between text-[10px] font-bold uppercase tracking-widest ${t('text-white/20', 'text-stone-300')}`}>
                                                        {STATUS_LABELS.map(l => <span key={l} className="flex-1 text-center">{l}</span>)}
                                                    </div>
                                                </div>
                                            </div>
                                            {pendingProduct && (
                                                <div className={`p-5 border-t ${t('bg-teal-500/5 border-teal-500/10', 'bg-teal-50 border-teal-100')}`}>
                                                    <div className="flex items-center justify-between">
                                                        <div>
                                                            <p className="text-sm font-bold text-teal-500">🎉 Your waste became "{pendingProduct.productName}"!</p>
                                                            <p className={`text-xs mt-1 ${t('text-white/30', 'text-stone-400')}`}>Buy it back for ₹{pendingProduct.price}</p>
                                                        </div>
                                                        <button onClick={() => handleAcceptProduct(pendingProduct)} className="px-5 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white text-sm font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2">Buy <ArrowRight size={12} /></button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </ScrollReveal>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default MyListings;
