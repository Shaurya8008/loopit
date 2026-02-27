import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Leaf, PlusCircle, Package, Sparkles, ArrowRight } from 'lucide-react';
import Carousel3D from '../components/Carousel3D';
import FloatingParticles from '../components/FloatingParticles';
import ScrollReveal from '../components/ScrollReveal';
import FMCGBanner from '../components/FMCGBanner';
import SkeletonCard from '../components/SkeletonCard';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useT } from '../utils/theme';

const CATEGORY_COLORS = { Books: '#a78bfa', Plastic: '#22d3ee', Metal: '#94a3b8', Electronics: '#f472b6', Clothes: '#fb923c', Glass: '#34d399', Other: '#a1a1aa' };

const Marketplace = () => {
    const { products, setProducts, wasteListings, setWasteListings, sellToFMCG, isLoading } = useData();
    const { user } = useAuth();
    const { addToast } = useToast();
    const { isDark, t } = useT();
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [purchasingId, setPurchasingId] = useState(null);

    const realProducts = products.filter(p => p.status === 'listed' || p.status === 'pending_seller');
    const availableWaste = wasteListings.filter(w => w.status === 'listed').map(w => ({
        id: w.id,
        productName: w.itemName,
        category: w.category,
        price: Math.max(15, Math.round(parseFloat(w.quantity || 1) * 20)), // Generated price based on quantity
        ecoImpact: Math.round(parseFloat(w.quantity || 1) * 0.5) || 1,
        photoURL: w.photoURL,
        description: `Raw Material • ${w.quantity} ${w.unit} • ${w.condition} condition`,
        isWaste: true,
        sellerId: w.sellerId
    }));

    const availableProducts = [...realProducts, ...availableWaste];
    const totalEcoKg = availableProducts.reduce((acc, p) => acc + (p.ecoImpact || 0), 0);
    const filteredProducts = availableProducts.filter(p => {
        const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
        const matchSearch = !searchQuery || p.productName.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCat && matchSearch;
    });
    const categories = ['All', ...new Set(availableProducts.map(p => p.category))];

    const carouselImages = [
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?w=300&h=200&fit=crop',
        'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=300&h=200&fit=crop',
    ];

    const handleBuy = async (product) => {
        try {
            setPurchasingId(product.id);
            await new Promise((r, reject) => {
                if (Math.random() < 0.05) setTimeout(() => reject(new Error("Network Error")), 600);
                else setTimeout(r, 600);
            });
            if (product.isWaste) {
                setWasteListings(prev => prev.map(w => w.id === product.id ? { ...w, status: 'assigned', buyerId: user.uid, recyclerId: user.uid } : w));
            } else {
                setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: 'sold', buyerId: user.uid } : p));
            }
            setPurchasingId(null);
            addToast("🎉 You just gave waste a second life! Purchase confirmed.", "success");
        } catch (err) {
            setPurchasingId(null);
            addToast("Connection lost. Check your internet.", "error");
        }
    };

    const handleFMCGSell = (product, fmcgPrice) => {
        sellToFMCG(product.id, fmcgPrice);
        addToast(`✅ "${product.productName}" sold to FMCG partner for ₹${fmcgPrice}!`, "success");
    };

    return (
        <div className="space-y-0 animate-fade-in">
            {/* Header with 3D Carousel */}
            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 -mt-8 px-4 md:px-8 lg:px-12 pt-16 pb-8 overflow-hidden transition-colors ${t('', '')}`}>
                <div className={`absolute inset-0 ${t('bg-[#0a0a0a]', 'bg-gradient-to-b from-cyan-50 via-white to-stone-50')}`} />
                <div className={`absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[100px] ${t('bg-cyan-900/15', 'bg-cyan-200/30')}`} />

                {isDark && <FloatingParticles particleCount={40} particleSize={1.2} particleOpacity={0.3} glowIntensity={10} movementSpeed={0.2} particleColor="#22d3ee" mouseGravity="repel" mouseInfluence={100} />}

                <div className="relative z-10 max-w-6xl mx-auto">
                    <ScrollReveal>
                        <div className="text-center space-y-2 mb-8">
                            <div className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest border ${t('bg-white/5 border-white/10 text-cyan-300', 'bg-cyan-50 border-cyan-200 text-cyan-700')}`}><Sparkles size={12} /> Eco Products</div>
                            <h1 className={`text-4xl md:text-5xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Marketplace</h1>
                            <p className={`font-medium ${t('text-white/40', 'text-stone-400')}`}>Discover products born from recycled materials.</p>
                        </div>
                    </ScrollReveal>

                    <Carousel3D images={carouselImages} itemWidth={180} itemHeight={110} rotateSpeed={20} translateZ={280} borderRadius={14} />

                    <ScrollReveal delay={200}>
                        <div className="flex justify-center gap-6 mt-8">
                            <div className={`backdrop-blur-xl px-6 py-3 rounded-2xl border text-center ${t('bg-white/[0.04] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
                                <p className={`text-2xl font-black ${t('text-cyan-400', 'text-cyan-600')}`}>{availableProducts.length}</p>
                                <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Products</p>
                            </div>
                            <div className={`backdrop-blur-xl px-6 py-3 rounded-2xl border text-center ${t('bg-white/[0.04] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
                                <p className={`text-2xl font-black ${t('text-emerald-400', 'text-emerald-600')}`}>{totalEcoKg} kg</p>
                                <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Saved</p>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Filters */}
            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-6 border-y transition-colors ${t('bg-[#0e0e0e] border-white/5', 'bg-stone-50 border-stone-200')}`}>
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-grow">
                        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${t('text-white/20', 'text-stone-400')}`} size={16} />
                        <input type="text" placeholder="Search products..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            className={`w-full pl-9 pr-3 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/80 placeholder:text-white/20 focus:border-teal-500/50', 'bg-white border-stone-200 text-stone-800 placeholder:text-stone-400 focus:border-teal-500')}`} />
                    </div>
                    <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}
                        className={`px-4 py-3 border rounded-xl font-semibold text-sm outline-none ${t('bg-white/[0.04] border-white/[0.06] text-white/70 focus:border-teal-500/50', 'bg-white border-stone-200 text-stone-700 focus:border-teal-500')}`}>
                        {categories.map(cat => <option key={cat} value={cat} className={t('bg-stone-900', '')}>{cat}</option>)}
                    </select>
                </div>
            </section>

            {/* Product Grid */}
            <section className={`relative -mx-4 md:-mx-8 lg:-mx-12 px-4 md:px-8 lg:px-12 py-12 min-h-[50vh] transition-colors ${t('bg-[#0a0a0a]', 'bg-white')}`}>
                <div className="max-w-6xl mx-auto">
                    {isLoading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <SkeletonCard count={6} />
                        </div>
                    ) : filteredProducts.length === 0 ? (
                        <ScrollReveal>
                            <div className="py-24 text-center space-y-5 flex flex-col items-center">
                                <div className={`w-20 h-20 rounded-full flex items-center justify-center ${t('bg-white/5', 'bg-stone-100')}`}><ShoppingBag size={36} className={t('text-white/20', 'text-stone-300')} /></div>
                                <p className={`text-xl font-bold ${t('text-white/40', 'text-stone-400')}`}>No recycled products yet. Check back soon! ♻️</p>
                                <Link to="/seller/list">
                                    <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl shadow-lg hover:scale-[1.02] transition-all"><PlusCircle size={16} /> List Waste to Start</button>
                                </Link>
                            </div>
                        </ScrollReveal>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredProducts.map((product, i) => (
                                <ScrollReveal key={product.id} delay={i * 80}>
                                    <div className={`group relative rounded-3xl border transition-all duration-500 overflow-hidden ${t('bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/10', 'bg-white border-stone-100 hover:shadow-xl hover:-translate-y-1 shadow-sm')}`}>
                                        <div className={`h-48 overflow-hidden relative ${t('bg-white/[0.02]', 'bg-stone-100')}`}>
                                            {product.photoURL ? <img src={product.photoURL} alt={product.productName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> :
                                                <div className="w-full h-full flex items-center justify-center"><Package size={48} className={t('text-white/10', 'text-stone-300')} /></div>}
                                            <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-[10px] font-bold uppercase tracking-wider" style={{ color: CATEGORY_COLORS[product.category] || '#a1a1aa' }}>{product.category}</div>
                                        </div>
                                        <div className="p-6 space-y-4">
                                            <div>
                                                <h3 className={`text-lg font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>{product.productName}</h3>
                                                <p className={`text-xs font-medium mt-1 line-clamp-2 ${t('text-white/30', 'text-stone-400')}`}>{product.description}</p>
                                            </div>
                                            <div className="flex items-center gap-1.5 bg-emerald-500/10 px-2.5 py-1 rounded-lg w-fit">
                                                <Leaf size={12} className="text-emerald-400" /><span className="text-[10px] font-bold text-emerald-400">{product.ecoImpact} kg saved</span>
                                            </div>
                                            <FMCGBanner product={product} onAcceptFMCG={handleFMCGSell} />
                                            <div className="flex items-center justify-between pt-2">
                                                <p className={`text-2xl font-black ${t('text-teal-400', 'text-emerald-600')}`}>₹{product.price}</p>
                                                <button onClick={() => handleBuy(product)} disabled={purchasingId === product.id} className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed">
                                                    {purchasingId === product.id ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <>Buy Now <ArrowRight size={14} /></>}
                                                </button>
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

export default Marketplace;
