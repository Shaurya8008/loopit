import React from 'react';
import { MapPin, Scale, Clock, Package } from 'lucide-react';

const WasteCard = ({ item, onAction, actionLabel = 'Make Offer' }) => {
    const categoryColors = {
        Books: 'bg-amber-50 text-amber-700',
        Plastic: 'bg-blue-50 text-blue-700',
        Metal: 'bg-slate-50 text-slate-700',
        Electronics: 'bg-violet-50 text-violet-700',
        Clothes: 'bg-pink-50 text-pink-700',
        Glass: 'bg-cyan-50 text-cyan-700',
        Other: 'bg-stone-50 text-stone-600',
    };

    const conditionColors = {
        Good: 'text-green-600',
        Average: 'text-amber-600',
        Poor: 'text-red-500',
    };

    return (
        <div className="group bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-2xl hover:shadow-green-900/5 transition-all duration-500 overflow-hidden flex flex-col">
            {/* Image */}
            <div className="relative h-52 bg-gradient-to-br from-stone-50 to-stone-100 overflow-hidden">
                {item.photoURL ? (
                    <img src={item.photoURL} alt={item.itemName} className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-700" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <Package size={48} className="text-stone-200" />
                    </div>
                )}
                <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${categoryColors[item.category] || categoryColors.Other}`}>
                    {item.category}
                </div>
                <div className={`absolute top-3 right-3 px-2 py-1 rounded-full text-[10px] font-bold bg-white/90 backdrop-blur-md ${conditionColors[item.condition] || ''}`}>
                    {item.condition}
                </div>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4 flex-grow flex flex-col">
                <div>
                    <h3 className="text-lg font-extrabold text-stone-900 tracking-tight leading-snug">{item.itemName}</h3>
                    <div className="flex items-center gap-1.5 text-stone-400 text-xs font-semibold mt-1">
                        <MapPin size={12} className="text-green-600" />
                        {item.location}
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                    <div className="bg-stone-50 px-3 py-2 rounded-xl flex items-center gap-2">
                        <Scale size={14} className="text-green-600" />
                        <span className="text-xs font-bold text-stone-700">{item.quantity} {item.unit}</span>
                    </div>
                    <div className="bg-stone-50 px-3 py-2 rounded-xl flex items-center gap-2">
                        <Clock size={14} className="text-green-600" />
                        <span className="text-xs font-bold text-stone-700">
                            {item.createdAt instanceof Date ? item.createdAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) : 'Today'}
                        </span>
                    </div>
                </div>

                {onAction && (
                    <button
                        onClick={() => onAction(item)}
                        className="w-full py-3 bg-green-800 text-white rounded-xl font-bold text-sm hover:bg-green-950 transition-all shadow-lg shadow-green-900/10 active:scale-95 mt-auto"
                    >
                        {actionLabel}
                    </button>
                )}
            </div>
        </div>
    );
};

export default WasteCard;
