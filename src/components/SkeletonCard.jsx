import React from 'react';

const SkeletonCard = ({ count = 1 }) => {
    return Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white rounded-3xl border border-stone-100 overflow-hidden animate-pulse">
            <div className="h-52 bg-stone-100" />
            <div className="p-6 space-y-4">
                <div className="h-5 bg-stone-100 rounded-lg w-3/4" />
                <div className="h-3 bg-stone-50 rounded-lg w-1/2" />
                <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 bg-stone-50 rounded-xl" />
                    <div className="h-10 bg-stone-50 rounded-xl" />
                </div>
                <div className="h-11 bg-stone-100 rounded-xl" />
            </div>
        </div>
    ));
};

export default SkeletonCard;
