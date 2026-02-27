import React, { useState, useEffect, useRef } from 'react';

const AnimatedCounter = ({ value = 0, label = '', prefix = '', suffix = '' }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        const duration = 2000;
        const start = performance.now();
        const step = (now) => {
            const progress = Math.min((now - start) / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }, [isVisible, value]);

    return (
        <div ref={ref} className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-xl hover:shadow-green-900/5 transition-all duration-500 text-center group">
            <div className="text-4xl font-black text-green-800 tracking-tight group-hover:scale-110 transition-transform">
                {prefix}{count.toLocaleString()}{suffix}
            </div>
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-stone-400 mt-2">{label}</p>
        </div>
    );
};

export default AnimatedCounter;
