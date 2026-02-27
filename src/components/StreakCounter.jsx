import React from 'react';
import { Flame, Check, Gift } from 'lucide-react';
import { useT } from '../utils/theme';

const StreakCounter = ({ currentStreak = 0, milestone = 7 }) => {
    const { t } = useT();

    // Simulate last 7 days activity based on current streak
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const activeDays = new Array(7).fill(false);

    // Just a visual representation: fill from right to left based on streak
    // For a real app, this would be computed from user login/activity logs
    for (let i = 0; i < Math.min(currentStreak, 7); i++) {
        activeDays[6 - i] = true;
    }

    const progress = Math.min((currentStreak / milestone) * 100, 100);
    const daysLeft = Math.max(0, milestone - currentStreak);

    return (
        <div className={`p-6 rounded-3xl border flex flex-col justify-between ${t('bg-gradient-to-br from-orange-900/20 to-transparent border-orange-500/10', 'bg-gradient-to-br from-orange-50 to-white border-orange-200 shadow-sm')}`}>

            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-b from-orange-400 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                        <Flame size={20} className={currentStreak > 0 ? 'animate-pulse' : ''} />
                    </div>
                    <div>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-orange-400/80', 'text-orange-600')}`}>Current Streak</p>
                        <p className={`text-2xl font-black ${t('text-white', 'text-stone-900')}`}>{currentStreak} <span className={`text-sm font-medium ${t('text-white/40', 'text-stone-500')}`}>Days</span></p>
                    </div>
                </div>
                {daysLeft === 0 ? (
                    <div className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-xs font-bold ${t('bg-orange-500/20 text-orange-400', 'bg-orange-100 text-orange-600')}`}>
                        <Gift size={14} /> Milestone!
                    </div>
                ) : (
                    <div className="text-right">
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Next Reward</p>
                        <p className={`text-xs font-bold ${t('text-white/70', 'text-stone-600')}`}>{daysLeft} days to {milestone}🔥 badge</p>
                    </div>
                )}
            </div>

            {/* Days row */}
            <div className="flex justify-between items-center mb-5 gap-1">
                {days.map((d, i) => (
                    <div key={i} className="flex flex-col items-center gap-1.5 flex-1">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${activeDays[i] ? 'bg-gradient-to-b from-orange-400 to-rose-500 text-white shadow-md shadow-orange-500/20' : t('bg-white/5 text-white/20', 'bg-stone-100 text-stone-300')}`}>
                            {activeDays[i] ? <Check size={14} strokeWidth={3} /> : <span className="text-[10px] font-bold">{d}</span>}
                        </div>
                    </div>
                ))}
            </div>

            {/* Progress to milestone */}
            <div>
                <div className={`w-full h-1.5 rounded-full overflow-hidden ${t('bg-white/10', 'bg-stone-200')}`}>
                    <div className="h-full bg-gradient-to-r from-orange-500 to-rose-500 transition-all duration-1000 ease-out" style={{ width: `${progress}%` }} />
                </div>
                <p className={`text-[10px] font-medium mt-2 text-center ${t('text-white/40', 'text-stone-500')}`}>
                    {currentStreak === 0 ? "Log in today to start your streak!" : "You're on fire! Keep it up tomorrow."}
                </p>
            </div>
        </div>
    );
};

export default StreakCounter;
