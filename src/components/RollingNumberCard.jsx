import React, { useState, useEffect, useRef } from 'react';

/**
 * RollingNumberCard — Recreation of Framer Rolling Number Cards.
 * Features: rolling number animation with flicker, animated glowing border,
 * dark glassmorphic card style.
 */
const useRollingNumber = (value, durationMs = 1500) => {
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        let start = null;
        let mounted = true;

        const step = (ts) => {
            if (!mounted) return;
            if (!start) start = ts;
            const progress = Math.min((ts - start) / durationMs, 1);
            let cur = Math.floor(progress * value);
            // Flicker effect
            if (progress < 1 && Math.random() > 0.85) {
                cur += Math.floor(Math.random() * 6);
            }
            setDisplay(cur > value ? value : cur);
            if (progress < 1) requestAnimationFrame(step);
        };

        requestAnimationFrame(step);
        return () => { mounted = false; };
    }, [value, durationMs]);

    return display;
};

const RollingNumberCard = ({
    value = 0,
    label = '',
    prefix = '',
    suffix = '',
    icon: Icon,
    glowColor = '#4ade80',
    delay = 0,
}) => {
    const [visible, setVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); observer.unobserve(e.target); } },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [delay]);

    const rollingValue = useRollingNumber(visible ? value : 0, 1800);

    const formatNumber = (n) => {
        if (n >= 1000) return n.toLocaleString();
        return n.toString();
    };

    return (
        <div
            ref={ref}
            className="relative group"
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
            }}
        >
            {/* Animated glowing border */}
            <div
                className="absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `conic-gradient(from 0deg, ${glowColor}00, ${glowColor}80, ${glowColor}00, ${glowColor}60, ${glowColor}00)`,
                    animation: 'spin-slow 4s linear infinite',
                    filter: 'blur(1px)',
                }}
            />

            {/* Card body */}
            <div className="relative bg-stone-900/90 backdrop-blur-xl rounded-3xl p-8 border border-stone-800/60 overflow-hidden h-full">
                {/* Inner glow on hover */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                        background: `radial-gradient(circle at 50% 50%, ${glowColor}08 0%, transparent 70%)`,
                    }}
                />

                <div className="relative z-10 space-y-4">
                    {Icon && (
                        <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                            style={{ backgroundColor: `${glowColor}15`, color: glowColor }}
                        >
                            <Icon size={24} />
                        </div>
                    )}

                    <div className="space-y-1">
                        <p
                            className="text-4xl md:text-5xl font-black tracking-tight tabular-nums"
                            style={{ color: glowColor }}
                        >
                            {prefix}{formatNumber(rollingValue)}{suffix}
                        </p>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-400">
                            {label}
                        </p>
                    </div>
                </div>

                {/* Scan line effect */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.02]"
                    style={{
                        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
                    }}
                />
            </div>
        </div>
    );
};

export default RollingNumberCard;
