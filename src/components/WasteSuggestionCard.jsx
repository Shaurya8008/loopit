import React, { useState } from 'react';
import { Leaf, Lightbulb, ChevronDown, Hammer, Sparkles } from 'lucide-react';
import { useT } from '../utils/theme';

const WasteSuggestionCard = ({ suggestion }) => {
    const { isDark, t } = useT();
    const [expanded, setExpanded] = useState(false);
    if (!suggestion) return null;

    return (
        <div className={`rounded-3xl border overflow-hidden transition-all duration-300 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200 shadow-sm')}`}>
            {/* Header — always visible */}
            <div className="p-5">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{suggestion.icon}</span>
                    <div>
                        <p className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Waste Type</p>
                        <p className="text-sm font-black" style={{ color: suggestion.typeColor }}>{suggestion.type}</p>
                    </div>
                </div>

                {/* Eco Alternatives */}
                <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2">
                        <Leaf size={14} className="text-emerald-400" />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>Eco Alternatives</span>
                    </div>
                    <ul className="space-y-1.5">
                        {suggestion.alternatives.slice(0, 2).map((alt, i) => (
                            <li key={i} className={`text-xs font-medium pl-5 relative ${t('text-white/50', 'text-stone-500')}`}>
                                <span className="absolute left-1 top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                {alt}
                            </li>
                        ))}
                    </ul>
                </div>

                <button onClick={() => setExpanded(!expanded)}
                    className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest ${t('text-teal-400 hover:text-teal-300', 'text-emerald-600 hover:text-emerald-700')} transition-colors`}>
                    <Lightbulb size={12} /> {expanded ? 'Hide' : 'Show'} DIY Ideas
                    <ChevronDown size={12} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
            </div>

            {/* DIY Ideas — expandable */}
            {expanded && (
                <div className={`p-5 border-t space-y-3 animate-fade-in ${t('border-white/[0.06] bg-white/[0.02]', 'border-stone-100 bg-stone-50')}`}>
                    <div className="flex items-center gap-2 mb-2">
                        <Hammer size={14} className="text-amber-400" />
                        <span className={`text-[10px] font-bold uppercase tracking-widest ${t('text-white/30', 'text-stone-400')}`}>What you can make from this waste</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {suggestion.diyIdeas.map((idea, i) => (
                            <div key={i} className={`rounded-2xl border p-4 space-y-1.5 ${t('bg-white/[0.03] border-white/[0.06]', 'bg-white border-stone-200')}`}>
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">{idea.icon}</span>
                                    <h4 className={`text-sm font-black ${t('text-white', 'text-stone-900')}`}>{idea.name}</h4>
                                </div>
                                <p className={`text-[11px] font-medium leading-relaxed ${t('text-white/30', 'text-stone-400')}`}>{idea.desc}</p>
                                <span className={`inline-block text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-md ${idea.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-400' :
                                        idea.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-400' :
                                            'bg-red-500/10 text-red-400'
                                    }`}>{idea.difficulty}</span>
                            </div>
                        ))}
                    </div>

                    {/* Extra alternatives */}
                    {suggestion.alternatives.length > 2 && (
                        <div className="pt-2 space-y-1.5">
                            {suggestion.alternatives.slice(2).map((alt, i) => (
                                <p key={i} className={`text-xs font-medium pl-5 relative ${t('text-white/40', 'text-stone-500')}`}>
                                    <span className="absolute left-1 top-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                    {alt}
                                </p>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default WasteSuggestionCard;
