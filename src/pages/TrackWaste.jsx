import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { useT } from '../utils/theme';
import { Search, Package, Eye, IndianRupee, Truck, Recycle, Award, MapPin, Share2, Download, Link as LinkIcon, AlertCircle } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';

const TRACKING_STEPS = [
    { id: 1, label: 'Waste Listed', icon: Package, key: 'listed' },
    { id: 2, label: 'Viewing', icon: Eye, key: 'viewing' },
    { id: 3, label: 'Offer Received', icon: IndianRupee, key: 'assigned' },
    { id: 4, label: 'Pickup', icon: Truck, key: 'pickedup' },
    { id: 5, label: 'Processing', icon: Recycle, key: 'recycled' },
    { id: 6, label: 'Created', icon: Award, key: 'product' },
    { id: 7, label: 'Destination', icon: MapPin, key: 'done' },
];

const VerticalStepper普及 = ({ listing, product, t }) => {
    // Logic to determine current active step based on listing status and product
    let activeStepIdx = 0;
    if (listing.status === 'listed') activeStepIdx = 1; // viewing
    if (listing.status === 'assigned') activeStepIdx = 3; // Pickup scheduled (assigned means accepted)
    if (listing.status === 'pickedup') activeStepIdx = 4; // Being recycled
    if (listing.status === 'recycled') activeStepIdx = 5; // Product created (maybe not yet published)
    if (product) activeStepIdx = 5;
    if (product && ['sold', 'donated', 'sold_fmcg'].includes(product.status)) activeStepIdx = 6;

    const getStatus = (idx) => {
        if (idx < activeStepIdx) return 'completed';
        if (idx === activeStepIdx) return 'active';
        return 'waiting';
    };

    const steps = [
        { title: "📦 Waste Listed", desc: `Registered on ${new Date(listing.createdAt).toLocaleDateString()}` },
        { title: "👀 Recyclers Viewing", desc: "Recyclers are looking at your item" },
        { title: "💰 Offer Received", desc: listing.offeredPrice ? `Offer accepted: ₹${listing.offeredPrice}` : "Waiting for offers" },
        { title: "🚐 Pickup Scheduled", desc: "Recycler will arrive soon" },
        { title: "♻️ Being Recycled", desc: "Transforming your waste into something new!" },
        { title: "✨ Product Created!", desc: product ? `${product.productName} for ₹${product.price}` : "Almost ready!" },
        { title: "🏁 Final Destination", desc: product?.buyerId ? "Sold to an eco-buyer 🎉" : (product?.ngoId ? "Donated to NGO 💚" : "On marketplace") },
    ];

    return (
        <div className="relative pl-6 space-y-6 before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:pr-0.5 before:from-transparent before:via-stone-200 before:to-transparent">
            {steps.map((step, idx) => {
                const status = getStatus(idx);
                const isCompleted = status === 'completed';
                const isActive = status === 'active';
                const isWaiting = status === 'waiting';

                return (
                    <div key={idx} className="relative flex items-center md:justify-center group">
                        <div className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center w-6 h-6 rounded-full border-4 shadow-sm transition-all duration-300 z-10 
                            ${isCompleted ? 'bg-emerald-500 border-emerald-200' : isActive ? 'bg-white border-emerald-500 animate-pulse' : 'bg-stone-100 border-stone-200'}`}>
                        </div>
                        <div className={`ml-10 md:w-1/2 p-4 rounded-xl border transition-all duration-300 ${isCompleted ? t('bg-emerald-500/5 border-emerald-500/20', 'bg-emerald-50/50 border-emerald-100') : isActive ? t('bg-white/[0.04] border-white/10 shadow-lg', 'bg-white border-stone-200 shadow-md') : t('bg-transparent border-white/5 opacity-50', 'bg-transparent border-stone-100 opacity-60')}
                             ${idx % 2 === 0 ? 'md:ml-auto md:mr-10 md:text-left' : 'md:mr-auto md:ml-10 md:text-right'}`}>
                            <h4 className={`text-sm font-black ${isCompleted ? 'text-emerald-500' : isActive ? t('text-white', 'text-stone-900') : t('text-white/40', 'text-stone-400')}`}>{step.title}</h4>
                            <p className="text-xs font-medium mt-1 text-stone-500">{step.desc}</p>

                            {/* Actions per step */}
                            {idx === 3 && isActive && (
                                <button className="mt-3 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-bold rounded-lg w-full text-center">Mark Handed Over</button>
                            )}
                            {idx === 5 && isActive && product && (
                                <div className="mt-3 flex gap-2">
                                    <button className="flex-1 py-1.5 px-2 bg-gradient-to-r from-violet-500 to-purple-500 text-white text-[9px] font-bold rounded-lg text-center leading-tight">Buy Back ₹{Math.round(product.price * 0.8)}</button>
                                    <button className={`flex-1 py-1.5 px-2 text-[9px] font-bold rounded-lg border text-center leading-tight ${t('bg-white/5 text-white/50 border-white/10', 'bg-stone-50 text-stone-500 border-stone-200')}`}>Sell Market</button>
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// ... other role views (RecyclerKanban, BuyerTimeline, NDOTimeline) ...

const TrackWaste = () => {
    const { user, role } = useAuth();
    const { wasteListings, products } = useData();
    const { isDark, t } = useT();
    const { code } = useParams();
    const navigate = useNavigate();

    const [searchCode, setSearchCode] = useState(code || '');
    const [searchedData, setSearchedData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (code) handleSearch(code);
    }, [code]);

    const handleSearch = async (trackingCode) => {
        if (!trackingCode) return;
        setLoading(true);
        try {
            const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
            const res = await fetch(`${API_URL}/api/waste/track/${trackingCode}`);
            if (res.ok) {
                const data = await res.json();
                setSearchedData(data);
                if (trackingCode !== code) navigate(`/track/${trackingCode}`, { replace: true });
            } else {
                setSearchedData('not_found');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Derived Data for Authenticated Dashboard View
    const myListings = wasteListings.filter(l => l.sellerId === user?.clerkId || l.sellerId === user?.uid);
    const myPickups = wasteListings.filter(l => l.recyclerId === user?.clerkId || l.recyclerId === user?.uid);
    const myPurchases = products.filter(p => p.buyerId === user?.clerkId || p.buyerId === user?.uid);
    const myDonations = products.filter(p => p.ngoId === user?.clerkId || p.ngoId === user?.uid);

    return (
        <div className="space-y-8 animate-fade-in pb-12">

            {/* Header / Search Area */}
            <section className="text-center space-y-4 max-w-2xl mx-auto pt-8 px-4">
                <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4 ${t('bg-emerald-500/10 text-emerald-400', 'bg-emerald-50 text-emerald-600')}`}>
                    <MapPin size={28} />
                </div>
                <h1 className={`text-3xl md:text-4xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>
                    Track Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Waste</span>
                </h1>
                <p className={`text-sm md:text-base font-medium max-w-lg mx-auto ${t('text-white/50', 'text-stone-500')}`}>
                    Like a food delivery tracker, but for making the world greener. Enter your tracking code below.
                </p>

                <div className="relative mt-8 group flex max-w-md mx-auto">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search size={18} className={t('text-white/30 group-focus-within:text-emerald-400', 'text-stone-400 group-focus-within:text-emerald-500')} />
                    </div>
                    <input
                        type="text"
                        placeholder="e.g. LPT-2026-XXXXX"
                        value={searchCode}
                        onChange={(e) => setSearchCode(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchCode)}
                        className={`w-full pl-11 pr-24 py-4 rounded-full text-sm font-bold border outline-none transition-all shadow-lg ${t('bg-white/[0.03] border-white/[0.08] text-white focus:bg-white/[0.05] focus:border-emerald-500/50', 'bg-white border-stone-200 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10')}`}
                    />
                    <button
                        onClick={() => handleSearch(searchCode)}
                        disabled={loading || !searchCode}
                        className="absolute inset-y-2 right-2 px-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold rounded-full shadow-md hover:scale-[1.02] active:scale-95 disabled:opacity-50 transition-all flex items-center gap-2">
                        {loading ? 'Searching...' : 'Track'}
                    </button>
                </div>
            </section>

            {/* Render Specific Search Result if search is active */}
            {searchedData === 'not_found' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <AlertCircle size={48} className={`mb-4 ${t('text-white/20', 'text-stone-300')}`} />
                    <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>Tracking Code Not Found</h3>
                    <p className={`text-sm font-medium mt-2 ${t('text-white/50', 'text-stone-500')}`}>Please check your code and try again.</p>
                </div>
            ) : searchedData && searchedData.listing ? (
                <section className="max-w-4xl mx-auto px-4 mt-12 animate-slide-up">
                    <div className={`p-6 md:p-8 rounded-3xl border shadow-xl ${t('bg-gradient-to-br from-white/[0.03] to-white/[0.01] border-white/10', 'bg-white border-stone-200')}`}>
                        <div className="flex flex-col md:flex-row gap-8">
                            <div className="w-full md:w-1/3 space-y-4">
                                <div>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-emerald-400', 'text-emerald-600')}`}>Tracking Code</p>
                                    <p className={`text-xl font-black ${t('text-white', 'text-stone-900')}`}>{searchedData.listing.trackingCode}</p>
                                </div>
                                <div className={`aspect-square rounded-2xl overflow-hidden border ${t('border-white/10', 'border-stone-200')} bg-stone-100 flex items-center justify-center`}>
                                    {searchedData.listing.photoURL ? <img src={searchedData.listing.photoURL} alt="Waste" className="w-full h-full object-cover" /> : <Package size={48} className="text-stone-300" />}
                                </div>
                                <div>
                                    <p className={`text-sm font-bold ${t('text-white', 'text-stone-900')}`}>{searchedData.listing.itemName}</p>
                                    <p className={`text-xs font-medium mt-1 ${t('text-white/50', 'text-stone-500')}`}>{searchedData.listing.quantity} {searchedData.listing.unit} • {searchedData.listing.category}</p>
                                </div>

                                {/* Share Action */}
                                <div className={`mt-8 p-4 rounded-2xl border ${t('bg-emerald-900/10 border-emerald-500/20', 'bg-emerald-50 border-emerald-100')}`}>
                                    <p className="text-xs font-bold text-center mb-3">Share this waste journey 🌿</p>
                                    <div className="flex gap-2 justify-center">
                                        <button className="p-2 rounded-lg bg-emerald-500 text-white hover:scale-105 transition-all"><Share2 size={16} /></button>
                                        <button className="p-2 rounded-lg bg-emerald-500 text-white hover:scale-105 transition-all"><LinkIcon size={16} /></button>
                                        <button className="p-2 rounded-lg bg-emerald-500 text-white hover:scale-105 transition-all"><Download size={16} /></button>
                                    </div>
                                </div>
                            </div>
                            <div className="w-full md:w-2/3">
                                <h3 className={`text-lg font-black mb-6 ${t('text-white', 'text-stone-900')}`}>Journey Timeline</h3>
                                <VerticalStepper普及 listing={searchedData.listing} product={searchedData.product} t={t} />
                            </div>
                        </div>
                    </div>
                </section>
            ) : null}

            {/* SELLER ROLE DASHBOARD (Multiple Trackers) */}
            {!searchedData && user && role === 'seller' && (
                <section className="max-w-4xl mx-auto px-4 mt-12 space-y-12">
                    <h2 className={`text-2xl font-black border-b pb-4 ${t('text-white border-white/10', 'text-stone-900 border-stone-200')}`}>My Local Impact Journeys</h2>
                    {myListings.length === 0 ? (
                        <p className={`text-center py-12 text-sm font-medium ${t('text-white/40', 'text-stone-500')}`}>You haven't listed any waste yet. Start selling to track its journey!</p>
                    ) : (
                        myListings.map(listing => {
                            const mappedProduct = products.find(p => p.originalWasteId === listing._id);
                            return (
                                <div key={listing._id} className={`p-6 rounded-3xl border mb-8 ${t('bg-white/[0.02] border-white/[0.05]', 'bg-white border-stone-200 shadow-sm')}`}>
                                    <div className="flex justify-between items-start mb-8">
                                        <div>
                                            <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-emerald-400', 'text-emerald-600')}`}>{listing.trackingCode || 'Tracking Pending'}</p>
                                            <h3 className={`text-xl font-black ${t('text-white', 'text-stone-900')}`}>{listing.itemName}</h3>
                                        </div>
                                        <div className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest ${t('bg-white/10 text-white/70', 'bg-stone-100 text-stone-600')}`}>
                                            {listing.status}
                                        </div>
                                    </div>
                                    <VerticalStepper普及 listing={listing} product={mappedProduct} t={t} />
                                </div>
                            )
                        })
                    )}
                </section>
            )}

            {/* RECYCLER KANBAN DASHBOARD */}
            {!searchedData && user && role === 'recycler' && (
                <section className="max-w-7xl mx-auto px-4 mt-12">
                    <h2 className={`text-2xl font-black border-b pb-4 mb-8 ${t('text-white border-white/10', 'text-stone-900 border-stone-200')}`}>Live Pipeline</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
                        {/* Column 1: Outbound Offers */}
                        <div className={`rounded-3xl border p-4 min-w-[280px] ${t('bg-white/[0.01] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
                            <h3 className={`text-sm font-black mb-4 flex items-center justify-between ${t('text-stone-400', 'text-stone-500')}`}>
                                <span>1. To Pickup</span> <span className="bg-stone-200 dark:bg-stone-800 px-2 py-0.5 rounded text-xs">{myPickups.filter(l => l.status === 'assigned').length}</span>
                            </h3>
                            <div className="space-y-3">
                                {myPickups.filter(l => l.status === 'assigned').map(l => (
                                    <div key={l._id} className={`p-4 rounded-2xl border shadow-sm bg-white dark:bg-[#1a1a1a] dark:border-white/10`}>
                                        <p className="text-xs font-bold text-emerald-500 mb-1">{l.trackingCode}</p>
                                        <p className="text-sm font-bold dark:text-white truncate">{l.itemName}</p>
                                        <p className="text-[10px] text-stone-500 mt-1 flex items-center gap-1"><MapPin size={10} /> {l.location}</p>
                                        <button className="w-full mt-3 py-1.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold rounded-lg border border-emerald-500/20">Mark Picked Up</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Column 2: Processing */}
                        <div className={`rounded-3xl border p-4 min-w-[280px] ${t('bg-white/[0.01] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
                            <h3 className={`text-sm font-black mb-4 flex items-center justify-between ${t('text-amber-400', 'text-amber-600')}`}>
                                <span>2. Processing ♻️</span> <span className="bg-amber-100 dark:bg-amber-900/30 px-2 py-0.5 rounded text-xs">{myPickups.filter(l => l.status === 'pickedup').length}</span>
                            </h3>
                            <div className="space-y-3">
                                {myPickups.filter(l => l.status === 'pickedup').map(l => (
                                    <div key={l._id} className={`p-4 rounded-2xl border shadow-sm bg-white dark:bg-[#1a1a1a] dark:border-white/10`}>
                                        <p className="text-xs font-bold text-emerald-500 mb-1">{l.trackingCode}</p>
                                        <p className="text-sm font-bold dark:text-white truncate">{l.itemName}</p>
                                        <p className="text-[10px] text-stone-500 mt-1">{l.quantity} {l.unit}</p>
                                        <button className="w-full mt-3 py-1.5 bg-gradient-to-r from-teal-400 to-emerald-500 text-white text-xs font-bold rounded-lg">Create Product</button>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Column 3: Listed Products */}
                        <div className={`rounded-3xl border p-4 min-w-[280px] ${t('bg-white/[0.01] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
                            <h3 className={`text-sm font-black mb-4 flex items-center justify-between ${t('text-violet-400', 'text-violet-600')}`}>
                                <span>3. On Market🛒</span> <span className="bg-violet-100 dark:bg-violet-900/30 px-2 py-0.5 rounded text-xs">{products.filter(p => p.recyclerId === user?.uid && p.status === 'listed').length}</span>
                            </h3>
                            <div className="space-y-3">
                                {products.filter(p => p.recyclerId === user?.uid && p.status === 'listed').map(p => (
                                    <div key={p._id} className={`p-4 rounded-2xl border shadow-sm bg-white dark:bg-[#1a1a1a] dark:border-white/10`}>
                                        <div className="w-full h-24 bg-stone-100 dark:bg-white/5 rounded-xl mb-2 overflow-hidden border border-stone-200 dark:border-white/10 flex items-center justify-center">
                                            {p.photoURL ? <img src={p.photoURL} className="w-full h-full object-cover" /> : <Package size={24} className="text-stone-300" />}
                                        </div>
                                        <p className="text-sm font-bold dark:text-white truncate">{p.productName}</p>
                                        <p className="text-sm font-black text-violet-500 mt-1">₹{p.price}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {/* Column 4: Completed */}
                        <div className={`rounded-3xl border p-4 min-w-[280px] ${t('bg-white/[0.01] border-white/[0.04]', 'bg-stone-50 border-stone-200')}`}>
                            <h3 className={`text-sm font-black mb-4 flex items-center justify-between ${t('text-stone-400', 'text-stone-500')}`}>
                                <span>4. Completed ✅</span> <span className="bg-stone-200 dark:bg-stone-800 px-2 py-0.5 rounded text-xs">{products.filter(p => p.recyclerId === user?.uid && ['sold', 'donated', 'sold_fmcg'].includes(p.status)).length}</span>
                            </h3>
                            <div className="space-y-3">
                                {products.filter(p => p.recyclerId === user?.uid && ['sold', 'donated', 'sold_fmcg'].includes(p.status)).map(p => (
                                    <div key={p._id} className={`p-4 rounded-2xl border shadow-sm bg-white dark:bg-[#1a1a1a] opacity-60 dark:border-white/10`}>
                                        <p className="text-sm font-bold dark:text-white truncate">{p.productName}</p>
                                        <p className="text-[10px] uppercase font-bold text-stone-500 mt-1">{p.status.replace('_', ' ')}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* BUYER DASHBOARD */}
            {!searchedData && user && role === 'buyer' && (
                <section className="max-w-4xl mx-auto px-4 mt-12 space-y-12 animate-slide-up">
                    <h2 className={`text-2xl font-black border-b pb-4 ${t('text-white border-white/10', 'text-stone-900 border-stone-200')}`}>My Eco-Purchases</h2>
                    {myPurchases.length === 0 ? (
                        <p className={`text-center py-12 text-sm font-medium ${t('text-white/40', 'text-stone-500')}`}>You haven't bought any recycled products yet.</p>
                    ) : (
                        myPurchases.map(product => (
                            <div key={product._id} className={`p-6 md:p-8 rounded-3xl border mb-8 ${t('bg-white/[0.02] border-white/[0.05]', 'bg-white border-stone-200 shadow-sm')}`}>
                                {/* Order Tracking */}
                                <div className={`flex gap-6 mb-8 items-center border-b pb-6 ${t('border-white/10', 'border-stone-100')}`}>
                                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-stone-100 flex items-center justify-center flex-shrink-0 border border-stone-200/50">
                                        {product.photoURL ? <img src={product.photoURL} className="w-full h-full object-cover" /> : <Package className="text-stone-300" />}
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">Order #{product._id.substring(0, 8).toUpperCase()}</p>
                                        <h3 className={`text-xl font-black md:text-2xl ${t('text-white', 'text-stone-900')}`}>{product.productName}</h3>
                                        <p className="text-sm font-black text-violet-500 mt-1">₹{product.price}</p>
                                    </div>
                                </div>

                                {/* Horizontal Timeline */}
                                <div className="flex justify-between items-center relative mb-12 sm:px-4">
                                    <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-1.5 rounded-full z-0 ${t('bg-white/10', 'bg-stone-200')}`}></div>
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1.5 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full z-0 transition-all duration-1000" style={{ width: product.deliveryStatus === 'delivered' ? '100%' : product.deliveryStatus === 'dispatched' ? '66%' : '33%' }}></div>

                                    {['Ordered', 'Preparing', 'Dispatched', 'Delivered'].map((step, idx) => {
                                        const statusMap = { 'Ordered': 1, 'Preparing': 2, 'Dispatched': 3, 'Delivered': 4 };
                                        let currentStep = 2; // Default to Preparing
                                        if (product.deliveryStatus === 'dispatched') currentStep = 3;
                                        if (product.deliveryStatus === 'delivered' || product.status === 'sold') currentStep = 4;

                                        const isActive = statusMap[step] === currentStep;
                                        const isCompleted = statusMap[step] <= currentStep;
                                        return (
                                            <div key={step} className="relative z-10 flex flex-col items-center gap-2">
                                                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center border-4 transition-all duration-500 text-xs md:text-sm font-black ${isCompleted ? 'bg-emerald-500 border-emerald-200 text-white shadow-[0_0_15px_rgba(16,185,129,0.5)]' : isActive ? t('bg-stone-800 border-emerald-500 text-white', 'bg-white border-emerald-400 text-stone-900') : t('bg-stone-900 border-stone-800 text-stone-600', 'bg-stone-50 border-stone-200 text-stone-400')}`}>
                                                    {isCompleted ? '✓' : idx + 1}
                                                </div>
                                                <span className={`absolute top-12 md:top-14 text-[9px] md:text-xs font-bold w-20 text-center ${isCompleted ? t('text-white', 'text-stone-900') : isActive ? t('text-white/80', 'text-stone-700') : t('text-white/30', 'text-stone-400')}`}>{step}</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Waste Origin Story */}
                                <div className={`mt-16 p-6 rounded-2xl border bg-gradient-to-br ${t('from-emerald-900/10 to-teal-900/5 border-emerald-500/20', 'from-emerald-50 to-teal-50/50 border-emerald-100')} relative overflow-hidden group`}>
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                                    <h4 className="flex items-center gap-2 text-sm font-black text-emerald-500 mb-4"><Recycle size={18} /> This product's journey</h4>
                                    <div className="space-y-3 text-xs md:text-sm font-medium relative z-10">
                                        <p className={t('text-white/80', 'text-stone-700')}><span className={t('text-white/40', 'text-stone-400')}>Original Waste:</span> Repurposed from local landfill diversions</p>
                                        <p className={t('text-white/80', 'text-stone-700')}><span className={t('text-white/40', 'text-stone-400')}>Creator:</span> Artisanal Recycler Partner</p>
                                        <p className={t('text-white/80', 'text-stone-700')}><span className={t('text-white/40', 'text-stone-400')}>Your Impact:</span> Saved 2.5kg of waste & earned <span className="font-bold text-emerald-500">+{(product.ecoImpact || 5)} 🌿 Carbon Credits</span></p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </section>
            )}

            {/* NGO DASHBOARD */}
            {!searchedData && user && role === 'ngo' && (
                <section className="max-w-4xl mx-auto px-4 mt-12 space-y-12 animate-slide-up">
                    <h2 className={`text-2xl font-black border-b pb-4 ${t('text-white border-white/10', 'text-stone-900 border-stone-200')}`}>Incoming Donations Tracker</h2>
                    {myDonations.length === 0 ? (
                        <p className={`text-center py-12 text-sm font-medium ${t('text-white/40', 'text-stone-500')}`}>No donations claimed or transit yet.</p>
                    ) : (
                        myDonations.map(donation => (
                            <div key={donation._id} className={`p-6 rounded-3xl border mb-6 flex flex-col md:flex-row md:items-center justify-between gap-6 ${t('bg-white/[0.02] border-white/[0.05]', 'bg-white border-stone-200 shadow-sm')}`}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${t('bg-teal-500/10 text-teal-400', 'bg-teal-50 text-teal-600')}`}>
                                        <Truck size={28} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-teal-500 uppercase tracking-widest">{donation.status === 'donated' ? 'Arrived & Received' : 'In Transit'}</p>
                                        <h3 className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{donation.productName}</h3>
                                        <p className={`text-xs font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>Donated by LoopIt Community</p>
                                    </div>
                                </div>
                                <div className={`p-4 rounded-2xl text-center min-w-[120px] ${t('bg-white/5', 'bg-stone-50')}`}>
                                    <p className={`text-xs font-bold ${t('text-white/50', 'text-stone-500')}`}>Communities Served</p>
                                    <p className="text-2xl font-black text-teal-500 mt-1">~12<span className="text-sm">/people</span></p>
                                </div>
                            </div>
                        ))
                    )}
                </section>
            )}

            {/* Map Placeholder for Global View */}
            {!searchedData && (
                <section className="max-w-4xl mx-auto px-4 mt-20">
                    <h2 className={`text-2xl font-black mb-4 ${t('text-white', 'text-stone-900')}`}>Global Waste Map</h2>
                    <div className={`w-full aspect-[2/1] rounded-3xl border-4 shadow-xl overflow-hidden relative flex flex-col items-center justify-center ${t('border-[#1a1a1a] bg-[#0f0f0f]', 'border-white bg-stone-100')}`}>
                        <div className="absolute inset-0 bg-map-pattern opacity-10 bg-[length:24px_24px] pointer-events-none"></div>
                        <MapPin size={48} className={t('text-white/10', 'text-stone-300')} />
                        <p className={`mt-4 text-sm font-bold ${t('text-white/30', 'text-stone-400')}`}>Map Visualization (Live Connections Syncing)</p>

                        {/* Decorative floating dots representing nodes */}
                        <div className="absolute top-[30%] left-[20%] w-3 h-3 bg-yellow-400 rounded-full animate-pulse shadow-[0_0_15px_#facc15]"></div>
                        <div className="absolute top-[50%] left-[50%] w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-[0_0_15px_#60a5fa] animation-delay-500"></div>
                        <div className="absolute top-[40%] left-[70%] w-3 h-3 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_15px_#34d399] animation-delay-1000"></div>

                        {/* Connecting lines SVG */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
                            <path d="M 20% 30% Q 35% 20% 50% 50% T 70% 40%" fill="none" strokeWidth="2" strokeDasharray="4 4" className={t('stroke-white/10', 'stroke-stone-300')} />
                        </svg>

                        <div className={`absolute bottom-4 left-4 p-3 rounded-xl border backdrop-blur-md text-[10px] font-bold space-y-2 ${t('bg-black/50 border-white/10', 'bg-white/80 border-stone-200')}`}>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-yellow-400"></div> Waste Listed</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-blue-400"></div> Recycler Processing</div>
                            <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-400"></div> Product Sold</div>
                        </div>
                    </div>
                </section>
            )}

        </div>
    );
};

export default TrackWaste;
