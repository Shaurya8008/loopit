import React, { useState } from 'react';
import { Leaf, TrendingUp, CircleDollarSign, ArrowRight, Calendar, Download, Star, Zap, Award, ChevronDown } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import RollingNumberCard from '../components/RollingNumberCard';
import { useAuth } from '../context/AuthContext';
import { useT } from '../utils/theme';

// Credit rates per kg
const CREDIT_RATES = {
    plastic: 2.5, metal: 1.8, paper: 1.2, glass: 0.8, cardboard: 1.0, organic: 0.5, ewaste: 3.0, other: 0.5,
};
const CREDIT_VALUE = 2.5; // ₹ per credit

// Demo credit history
const DEMO_HISTORY = [
    { id: 1, date: 'Feb 25', wasteType: 'plastic', kg: 5, credits: 12.5, listing: 'PET Bottles' },
    { id: 2, date: 'Feb 22', wasteType: 'paper', kg: 8, credits: 9.6, listing: 'Newspapers' },
    { id: 3, date: 'Feb 18', wasteType: 'ewaste', kg: 2, credits: 6.0, listing: 'Old Phone' },
    { id: 4, date: 'Feb 15', wasteType: 'metal', kg: 10, credits: 18.0, listing: 'Metal Scrap' },
    { id: 5, date: 'Feb 10', wasteType: 'glass', kg: 3, credits: 2.4, listing: 'Glass Bottles' },
    { id: 6, date: 'Feb 05', wasteType: 'organic', kg: 15, credits: 7.5, listing: 'Kitchen Waste' },
    { id: 7, date: 'Jan 28', wasteType: 'cardboard', kg: 12, credits: 12.0, listing: 'Boxes' },
    { id: 8, date: 'Jan 20', wasteType: 'plastic', kg: 7, credits: 17.5, listing: 'Plastic Bags' },
];

// Monthly data for bar chart
const MONTHLY_DATA = [
    { month: 'Sep', credits: 12 }, { month: 'Oct', credits: 28 },
    { month: 'Nov', credits: 35 }, { month: 'Dec', credits: 22 },
    { month: 'Jan', credits: 48 }, { month: 'Feb', credits: 56 },
];

const TYPE_COLORS = { plastic: '#22d3ee', metal: '#94a3b8', paper: '#a78bfa', glass: '#2dd4bf', cardboard: '#fb923c', organic: '#34d399', ewaste: '#f472b6', other: '#a1a1aa' };

const CarbonCredits = () => {
    const { user, role } = useAuth();
    const { isDark, t } = useT();
    const [showRedeem, setShowRedeem] = useState(false);
    const [showCashOut, setShowCashOut] = useState(false);

    const totalCredits = DEMO_HISTORY.reduce((a, h) => a + h.credits, 0);
    const thisMonthCredits = DEMO_HISTORY.filter(h => h.date.startsWith('Feb')).reduce((a, h) => a + h.credits, 0);
    const cashValue = (totalCredits * CREDIT_VALUE).toFixed(0);
    const maxBar = Math.max(...MONTHLY_DATA.map(m => m.credits));

    // Pie chart breakdown
    const breakdown = {};
    DEMO_HISTORY.forEach(h => { breakdown[h.wasteType] = (breakdown[h.wasteType] || 0) + h.credits; });
    const totalForPie = Object.values(breakdown).reduce((a, v) => a + v, 0);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <ScrollReveal>
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className={`text-3xl font-black tracking-tight ${t('text-white', 'text-stone-900')}`}>Carbon Credits</h1>
                        <p className={`text-sm font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>Every kg of waste you recycle earns carbon credits 🌱</p>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${t('bg-emerald-500/10 border-emerald-500/20', 'bg-emerald-50 border-emerald-200')}`}>
                        <Leaf size={16} className="text-emerald-400" />
                        <span className={`text-xs font-bold ${t('text-emerald-400', 'text-emerald-600')}`}>1 Credit = ₹{CREDIT_VALUE.toFixed(2)}</span>
                    </div>
                </div>
            </ScrollReveal>

            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <RollingNumberCard value={Math.round(totalCredits)} label="Total Credits" icon={Leaf} glowColor="#34d399" suffix=" 🌿" />
                <RollingNumberCard value={Math.round(thisMonthCredits)} label="This Month" icon={TrendingUp} glowColor="#22d3ee" delay={100} />
                <RollingNumberCard value={parseInt(cashValue)} label="Cash Value" icon={CircleDollarSign} glowColor="#a78bfa" prefix="₹" delay={200} />
                <RollingNumberCard value={DEMO_HISTORY.length} label="Transactions" icon={Calendar} glowColor="#fb923c" delay={300} />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Bar Chart — Monthly Credits */}
                <ScrollReveal>
                    <div className={`rounded-3xl border p-6 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-4 ${t('text-white/30', 'text-stone-400')}`}>Credits This Month</p>
                        <div className="flex items-end gap-2 h-40">
                            {MONTHLY_DATA.map((m, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                    <span className={`text-[9px] font-bold ${t('text-white/30', 'text-stone-400')}`}>{m.credits}</span>
                                    <div className="w-full rounded-t-lg transition-all bg-gradient-to-t from-emerald-600 to-emerald-400" style={{ height: `${(m.credits / maxBar) * 100}%`, minHeight: '8px' }} />
                                    <span className={`text-[9px] font-bold ${t('text-white/20', 'text-stone-400')}`}>{m.month}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </ScrollReveal>

                {/* Pie Chart — Breakdown by Type */}
                <ScrollReveal delay={100}>
                    <div className={`rounded-3xl border p-6 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-4 ${t('text-white/30', 'text-stone-400')}`}>Credits by Waste Type</p>
                        <div className="flex items-center gap-6">
                            {/* Simple donut */}
                            <div className="relative w-28 h-28 flex-shrink-0">
                                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                    {(() => {
                                        let offset = 0;
                                        return Object.entries(breakdown).map(([type, val]) => {
                                            const pct = (val / totalForPie) * 100;
                                            const el = <circle key={type} cx="18" cy="18" r="14" fill="none" stroke={TYPE_COLORS[type] || '#888'} strokeWidth="4" strokeDasharray={`${pct} ${100 - pct}`} strokeDashoffset={-offset} />;
                                            offset += pct;
                                            return el;
                                        });
                                    })()}
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className={`text-lg font-black ${t('text-white', 'text-stone-900')}`}>{Math.round(totalCredits)}</span>
                                </div>
                            </div>
                            {/* Legend */}
                            <div className="space-y-2 flex-grow">
                                {Object.entries(breakdown).map(([type, val]) => (
                                    <div key={type} className="flex items-center gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: TYPE_COLORS[type] }} />
                                        <span className={`text-[11px] font-bold capitalize flex-grow ${t('text-white/50', 'text-stone-600')}`}>{type}</span>
                                        <span className={`text-[11px] font-black ${t('text-white/70', 'text-stone-900')}`}>{val.toFixed(1)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>

            {/* Credit Value + Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ScrollReveal>
                    <div className={`rounded-3xl border p-6 ${t('bg-gradient-to-br from-emerald-900/20 to-teal-900/10 border-emerald-500/10', 'bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200')}`}>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${t('text-emerald-400/60', 'text-emerald-600')}`}>Your Credit Value</p>
                        <p className="text-4xl font-black text-emerald-400">₹{cashValue}</p>
                        <p className={`text-xs font-medium mt-2 ${t('text-white/30', 'text-stone-500')}`}>{Math.round(totalCredits)} credits × ₹{CREDIT_VALUE}/credit</p>
                        <button onClick={() => setShowCashOut(!showCashOut)}
                            className="mt-4 w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                            <CircleDollarSign size={16} /> Cash Out (Min 100 credits)
                        </button>
                        {showCashOut && (
                            <div className={`mt-3 p-4 rounded-xl border animate-fade-in ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <p className={`text-xs font-medium ${t('text-white/40', 'text-stone-500')}`}>Your ₹{cashValue} will be transferred to your linked bank account within 3-5 business days. Min cashout: 100 credits (₹250).</p>
                                <button className="mt-2 w-full py-2 bg-emerald-500 text-white text-xs font-bold rounded-lg">Confirm Cash Out →</button>
                            </div>
                        )}
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={100}>
                    <div className={`rounded-3xl border p-6 ${t('bg-gradient-to-br from-violet-900/20 to-purple-900/10 border-violet-500/10', 'bg-gradient-to-br from-violet-50 to-purple-50 border-violet-200')}`}>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-3 ${t('text-violet-400/60', 'text-violet-600')}`}>Redeem Credits</p>
                        <p className={`text-sm font-medium ${t('text-white/50', 'text-stone-600')}`}>Use your credits for exclusive rewards!</p>
                        <button onClick={() => setShowRedeem(!showRedeem)}
                            className="mt-4 w-full py-3 bg-gradient-to-r from-violet-500 to-purple-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-violet-500/25 hover:shadow-xl hover:scale-[1.01] transition-all flex items-center justify-center gap-2">
                            <Award size={16} /> Redeem Credits
                        </button>
                        {showRedeem && (
                            <div className="mt-3 space-y-2 animate-fade-in">
                                {[{ name: '🌳 Plant a Tree', cost: 50 }, { name: '🎫 LoopIt Premium 1mo', cost: 200 }, { name: '🏆 Gold Badge', cost: 100 }, { name: '💚 Donate to NGO', cost: 25 }].map((r, i) => (
                                    <div key={i} className={`p-3 rounded-xl border flex items-center justify-between ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                        <span className={`text-xs font-bold ${t('text-white/60', 'text-stone-700')}`}>{r.name}</span>
                                        <button className={`text-[10px] font-bold px-3 py-1 rounded-lg ${t('bg-violet-500/10 text-violet-400', 'bg-violet-50 text-violet-600')}`}>{r.cost} credits</button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </ScrollReveal>
            </div>

            {/* Credit Rate Table */}
            <ScrollReveal>
                <div className={`rounded-3xl border overflow-hidden ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                    <div className={`p-5 border-b ${t('border-white/[0.06]', 'border-stone-100')}`}>
                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>Credit Rates</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
                        {Object.entries(CREDIT_RATES).map(([type, rate]) => (
                            <div key={type} className={`p-4 border-b border-r text-center ${t('border-white/[0.04]', 'border-stone-100')}`}>
                                <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: TYPE_COLORS[type] }} />
                                <p className={`text-xs font-black capitalize ${t('text-white', 'text-stone-900')}`}>{type}</p>
                                <p className={`text-lg font-black mt-1`} style={{ color: TYPE_COLORS[type] }}>{rate}</p>
                                <p className={`text-[9px] font-bold ${t('text-white/20', 'text-stone-400')}`}>credits/kg</p>
                            </div>
                        ))}
                    </div>
                </div>
            </ScrollReveal>

            {/* Credit History Table */}
            <ScrollReveal>
                <div className={`rounded-3xl border overflow-hidden ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                    <div className={`p-5 border-b flex items-center justify-between ${t('border-white/[0.06]', 'border-stone-100')}`}>
                        <p className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>Credit History</p>
                        <button className={`text-[10px] font-bold flex items-center gap-1 ${t('text-white/30 hover:text-white/50', 'text-stone-400 hover:text-stone-600')}`}><Download size={12} /> Export CSV</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className={t('bg-white/[0.02]', 'bg-stone-50')}>
                                    {['Date', 'Listing', 'Type', 'Weight', 'Credits'].map(h => (
                                        <th key={h} className={`px-5 py-3 text-left text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {DEMO_HISTORY.map(h => (
                                    <tr key={h.id} className={`border-t transition-colors ${t('border-white/[0.04] hover:bg-white/[0.02]', 'border-stone-100 hover:bg-stone-50')}`}>
                                        <td className={`px-5 py-3 text-xs font-medium ${t('text-white/40', 'text-stone-500')}`}>{h.date}</td>
                                        <td className={`px-5 py-3 text-xs font-bold ${t('text-white/70', 'text-stone-700')}`}>{h.listing}</td>
                                        <td className="px-5 py-3">
                                            <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md capitalize" style={{ backgroundColor: `${TYPE_COLORS[h.wasteType]}15`, color: TYPE_COLORS[h.wasteType] }}>{h.wasteType}</span>
                                        </td>
                                        <td className={`px-5 py-3 text-xs font-bold ${t('text-white/50', 'text-stone-600')}`}>{h.kg} kg</td>
                                        <td className="px-5 py-3"><span className="text-sm font-black text-emerald-400">+{h.credits}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default CarbonCredits;
