import React from 'react';
import { CheckCircle } from 'lucide-react';

const steps = [
    { key: 'listed', label: 'Listed' },
    { key: 'assigned', label: 'Offer Received' },
    { key: 'pickedup', label: 'Picked Up' },
    { key: 'recycled', label: 'Recycled' },
];

const statusIndex = {
    listed: 0,
    assigned: 1,
    pickedup: 2,
    recycled: 3,
    pending_seller: 3,
    sold: 3,
    donated: 3,
    done: 3,
};

const StatusTracker = ({ status }) => {
    const currentIdx = statusIndex[status] ?? 0;

    return (
        <div className="flex items-center gap-0 w-full">
            {steps.map((step, i) => {
                const completed = i <= currentIdx;
                const isCurrent = i === currentIdx;

                return (
                    <React.Fragment key={step.key}>
                        <div className="flex flex-col items-center flex-shrink-0">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-500 ${completed
                                        ? 'bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/20'
                                        : 'bg-white border-stone-200 text-stone-300'
                                    } ${isCurrent ? 'ring-4 ring-green-100 scale-110' : ''}`}
                            >
                                {completed ? <CheckCircle size={18} /> : i + 1}
                            </div>
                            <span className={`text-[10px] font-bold uppercase tracking-widest mt-2 text-center leading-tight ${completed ? 'text-green-700' : 'text-stone-300'
                                }`}>
                                {step.label}
                            </span>
                        </div>
                        {i < steps.length - 1 && (
                            <div className={`flex-grow h-0.5 mx-1 mt-[-18px] transition-all duration-500 rounded-full ${i < currentIdx ? 'bg-green-500' : 'bg-stone-100'
                                }`} />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

export default StatusTracker;
