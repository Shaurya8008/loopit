import React from 'react';
import { AlertTriangle, ArrowRight, X, Building2 } from 'lucide-react';
import { useT } from '../utils/theme';

/**
 * FMCG Banner — shown on products unsold for 90+ days.
 * Notifies user that the product will be sold to FMCG partner.
 */
const FMCGBanner = ({ product, onAcceptFMCG, onDismiss }) => {
    const { isDark, t } = useT();

    const daysOld = Math.floor((new Date() - new Date(product.createdAt)) / 86400000);
    const isEligible = daysOld >= 90;
    if (!isEligible) return null;

    const fmcgPrice = Math.round(product.price * 0.4); // 40% of original

    return (
        <div className={`rounded-2xl border p-4 space-y-3 ${t('bg-amber-500/5 border-amber-500/15', 'bg-amber-50 border-amber-200')}`}>
            <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Building2 size={18} className="text-amber-500" />
                </div>
                <div className="flex-grow">
                    <div className="flex items-center gap-2">
                        <AlertTriangle size={14} className="text-amber-500" />
                        <h4 className={`text-sm font-black ${t('text-amber-400', 'text-amber-700')}`}>FMCG Partner Offer</h4>
                    </div>
                    <p className={`text-xs font-medium mt-1 ${t('text-white/40', 'text-stone-500')}`}>
                        Your <span className="font-bold">"{product.productName}"</span> hasn't been sold in <span className="font-bold">{daysOld} days</span>.
                        We can sell it to our FMCG partner for <span className="font-bold text-amber-500">₹{fmcgPrice}</span> (40% of ₹{product.price}).
                    </p>
                </div>
            </div>

            <div className="flex gap-2 justify-end">
                {onDismiss && (
                    <button onClick={onDismiss}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors ${t('text-white/30 hover:text-white/50 hover:bg-white/5', 'text-stone-400 hover:text-stone-600 hover:bg-stone-100')}`}>
                        Not Now
                    </button>
                )}
                <button onClick={() => onAcceptFMCG(product, fmcgPrice)}
                    className="flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-lg shadow-lg hover:scale-[1.02] transition-all">
                    Sell to FMCG <ArrowRight size={12} />
                </button>
            </div>
        </div>
    );
};

export default FMCGBanner;
