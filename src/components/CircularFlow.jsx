import React from 'react';
import { Recycle, ArrowRight } from 'lucide-react';

const CircularFlow = () => {
    const steps = [
        { label: 'Waste', emoji: '🗑️', angle: 0 },
        { label: 'Recycler', emoji: '♻️', angle: 90 },
        { label: 'Product', emoji: '🎁', angle: 180 },
        { label: 'Market', emoji: '🛍️', angle: 270 },
    ];

    return (
        <div className="relative w-72 h-72 mx-auto mt-12">
            {/* Spinning circle */}
            <div className="absolute inset-0 border-4 border-dashed border-green-200 rounded-full animate-spin-slow" />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-green-700 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-green-900/20">
                    <Recycle size={32} />
                </div>
            </div>

            {/* Step nodes */}
            {steps.map((step, i) => {
                const radians = (step.angle - 90) * (Math.PI / 180);
                const radius = 120;
                const x = 50 + (radius / 2.88) * Math.cos(radians);
                const y = 50 + (radius / 2.88) * Math.sin(radians);

                return (
                    <div
                        key={step.label}
                        className="absolute flex flex-col items-center gap-1 -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${x}%`, top: `${y}%` }}
                    >
                        <div className="w-14 h-14 bg-white rounded-2xl border-2 border-green-100 flex items-center justify-center text-2xl shadow-lg hover:scale-110 transition-transform cursor-default">
                            {step.emoji}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-stone-400">
                            {step.label}
                        </span>
                    </div>
                );
            })}
        </div>
    );
};

export default CircularFlow;
