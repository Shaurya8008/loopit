import React, { useState } from 'react';
import { Leaf, Info, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useT } from '../utils/theme';

/**
 * CreditsWidget — Small carbon credits widget for profile pages.
 * Shows credit count, mini progress bar, and tooltip.
 */
const CreditsWidget = ({ credits = 85.5, nextLevel = 100, label = 'Carbon Credits' }) => {
    const { isDark, t } = useT();
    const [showTooltip, setShowTooltip] = useState(false);
    const progress = Math.min((credits / nextLevel) * 100, 100);
    const LEVELS = [
        { name: 'Seedling', min: 0 },
        { name: 'Sapling', min: 50 },
        { name: 'Tree', min: 100 },
        { name: 'Forest', min: 500 },
        { name: 'Ecosystem', min: 1000 },
    ];
    const currentLevel = [...LEVELS].reverse().find(l => credits >= l.min) || LEVELS[0];
    const nextLevelInfo = LEVELS[LEVELS.indexOf(currentLevel) + 1];

    return (
        <div className={`rounded-2xl border p-4 transition-all hover:scale-[1.01] ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Leaf size={14} className="text-emerald-400" />
                    <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>{label}</span>
                </div>
                <div className="relative">
                    <button onClick={() => setShowTooltip(!showTooltip)} className={`p-1 rounded-full ${t('hover:bg-white/5 text-white/20', 'hover:bg-stone-100 text-stone-300')}`}>
                        <Info size={12} />
                    </button>
                    {showTooltip && (
                        <div className={`absolute right-0 top-7 w-56 p-3 rounded-xl border shadow-xl z-30 ${t('bg-stone-800 border-white/10', 'bg-white border-stone-200')}`}>
                            <p className={`text-[10px] font-medium leading-relaxed ${t('text-white/60', 'text-stone-600')}`}>
                                Carbon credits are earned every time waste is recycled. 1 credit = ₹2.50. Credits can be redeemed for rewards or cashed out!
                            </p>
                        </div>
                    )}
                </div>
            </div>

            <div className="flex items-end gap-2 mb-2">
                <span className="text-2xl font-black text-emerald-400">{credits.toFixed(1)}</span>
                <span className={`text-[10px] font-bold mb-1 ${t('text-white/20', 'text-stone-400')}`}>credits</span>
            </div>

            {/* Level + Progress */}
            <div className="flex items-center justify-between mb-1.5">
                <span className={`text-[9px] font-bold uppercase tracking-widest ${t('text-emerald-400/60', 'text-emerald-600')}`}>🌿 {currentLevel.name}</span>
                {nextLevelInfo && <span className={`text-[9px] font-bold ${t('text-white/20', 'text-stone-400')}`}>{nextLevelInfo.min - credits > 0 ? `${(nextLevelInfo.min - credits).toFixed(0)} to ${nextLevelInfo.name}` : ''}</span>}
            </div>
            <div className={`w-full h-1.5 rounded-full ${t('bg-white/5', 'bg-stone-100')}`}>
                <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all" style={{ width: `${progress}%` }} />
            </div>

            <Link to="/carbon-credits" className={`flex items-center gap-1 mt-3 text-[10px] font-bold transition-colors ${t('text-emerald-400/60 hover:text-emerald-400', 'text-emerald-600 hover:text-emerald-700')}`}>
                View details <ArrowRight size={10} />
            </Link>
        </div>
    );
};

export default CreditsWidget;
