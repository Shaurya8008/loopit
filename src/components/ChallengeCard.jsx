import React, { useState } from 'react';
import { Target, Gift, Leaf, CheckCircle2 } from 'lucide-react';
import { useT } from '../utils/theme';

const ChallengeCard = ({ challenge }) => {
    const { t } = useT();
    const { title, description, progress, total, unit, rewardCredits, icon: Icon = Target, color = 'emerald' } = challenge;
    const [claimed, setClaimed] = useState(false);

    const percent = Math.min((progress / total) * 100, 100);
    const completed = progress >= total;

    const COLORS = {
        emerald: { light: 'from-emerald-400 to-teal-500', dark: 'text-emerald-400', bg: t('bg-emerald-500/10 text-emerald-400', 'bg-emerald-100 text-emerald-600') },
        blue: { light: 'from-blue-400 to-indigo-500', dark: 'text-blue-400', bg: t('bg-blue-500/10 text-blue-400', 'bg-blue-100 text-blue-600') },
        violet: { light: 'from-violet-400 to-purple-500', dark: 'text-violet-400', bg: t('bg-violet-500/10 text-violet-400', 'bg-violet-100 text-violet-600') },
        orange: { light: 'from-orange-400 to-rose-500', dark: 'text-orange-400', bg: t('bg-orange-500/10 text-orange-400', 'bg-orange-100 text-orange-600') },
    };
    const theme = COLORS[color] || COLORS.emerald;

    return (
        <div className={`p-5 rounded-2xl border transition-all ${completed && !claimed ? t('bg-gradient-to-tr from-stone-900 to-stone-800 border-white/20 shadow-lg scale-[1.02]', 'bg-white border-stone-300 shadow-md scale-[1.02]') : t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
            <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${theme.bg}`}>
                    <Icon size={20} />
                </div>
                <div className="flex-grow">
                    <div className="flex items-start justify-between">
                        <div>
                            <h4 className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{title}</h4>
                            <p className={`text-[10px] font-medium leading-snug mt-1 ${t('text-white/40', 'text-stone-500')}`}>{description}</p>
                        </div>
                        <div className={`flex flex-col items-end`}>
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Reward</span>
                            <span className={`text-xs font-black flex items-center gap-1 ${theme.dark}`}><Leaf size={10} /> +{rewardCredits}</span>
                        </div>
                    </div>

                    {/* Progress Bar Area */}
                    <div className="mt-4">
                        <div className="flex items-end justify-between mb-1.5">
                            <span className={`text-[10px] font-bold uppercase tracking-widest ${theme.dark}`}>
                                {completed ? 'Goal Reached!' : 'Progress'}
                            </span>
                            <span className={`text-xs font-black ${t('text-white', 'text-stone-900')}`}>{progress} <span className={`text-[10px] font-medium ${t('text-white/30', 'text-stone-400')}`}>/ {total} {unit}</span></span>
                        </div>
                        <div className={`w-full h-2 rounded-full overflow-hidden ${t('bg-white/5', 'bg-stone-100')}`}>
                            <div className={`h-full bg-gradient-to-r ${theme.light} transition-all duration-1000 ease-out`} style={{ width: `${percent}%` }} />
                        </div>
                    </div>

                    {/* Action Button */}
                    {completed && !claimed ? (
                        <button onClick={() => setClaimed(true)} className={`w-full mt-4 py-2 bg-gradient-to-r ${theme.light} text-white text-xs font-bold rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-1.5 animate-fade-in`}>
                            <Gift size={14} /> Claim {rewardCredits} Credits
                        </button>
                    ) : claimed ? (
                        <div className={`w-full mt-4 py-1.5 text-center rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${t('bg-white/5 text-white/30', 'bg-stone-50 text-stone-400')}`}>
                            <CheckCircle2 size={14} className="text-emerald-500" /> Reward Claimed
                        </div>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default ChallengeCard;
