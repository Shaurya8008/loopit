import React from 'react';

/**
 * Animated Liquid Background — CSS-only recreation of the Framer liquid blob effect.
 * Uses animated radial gradients with blend modes for a plasma/lava look.
 * Props: colors (array of 3 hex), speed (seconds), className
 */
const LiquidBackground = ({
    colors = ['#14532d', '#16a34a', '#052e16'],
    speed = 12,
    className = '',
}) => {
    return (
        <div
            className={`absolute inset-0 overflow-hidden ${className}`}
            style={{ filter: 'blur(0px)' }}
        >
            {/* Layer 1 — large slow blob */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '140%',
                    height: '140%',
                    left: '-20%',
                    top: '-20%',
                    background: `radial-gradient(circle at 30% 40%, ${colors[0]}cc 0%, transparent 60%)`,
                    animation: `liquid-drift-1 ${speed}s ease-in-out infinite`,
                }}
            />
            {/* Layer 2 — medium pulse blob */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '120%',
                    height: '120%',
                    left: '-10%',
                    top: '-10%',
                    background: `radial-gradient(circle at 70% 60%, ${colors[1]}99 0%, transparent 55%)`,
                    animation: `liquid-drift-2 ${speed * 0.8}s ease-in-out infinite`,
                    mixBlendMode: 'screen',
                }}
            />
            {/* Layer 3 — small fast blob */}
            <div
                className="absolute rounded-full"
                style={{
                    width: '80%',
                    height: '80%',
                    left: '10%',
                    top: '10%',
                    background: `radial-gradient(circle at 50% 50%, ${colors[2]}88 0%, transparent 50%)`,
                    animation: `liquid-drift-3 ${speed * 0.6}s ease-in-out infinite`,
                    mixBlendMode: 'screen',
                }}
            />
            {/* Noise overlay for organic texture */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                }}
            />
        </div>
    );
};

export default LiquidBackground;
