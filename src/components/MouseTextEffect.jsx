import React, { useRef, useState, useCallback, useEffect } from 'react';

/**
 * MouseTextEffect — Recreation of Framer MouseTextEffect.
 * Large text with multi-layered shadow that follows the cursor.
 * Shadow direction and spread respond to mouse position.
 */
const MouseTextEffect = ({
    text = 'LoopIt',
    copies = 60,
    textColor = '#ffffff',
    shadowColor = '#4ade80',
    fontSize = 140,
    fontWeight = 900,
    shadowScaleFactor = 0.012,
    className = '',
}) => {
    const containerRef = useRef(null);
    const [direction, setDirection] = useState({ h: 1, v: 1 });
    const rafRef = useRef(null);

    const handlePointer = useCallback((e) => {
        if (!containerRef.current) return;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
            const rect = containerRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            let h = x > rect.width / 2
                ? -((x - rect.width / 2) / (rect.width / 2))
                : (rect.width / 2 - x) / (rect.width / 2);
            let v = y > rect.height / 2
                ? -((y - rect.height / 2) / (rect.height / 2))
                : (rect.height / 2 - y) / (rect.height / 2);

            setDirection({ h: Math.max(-1, Math.min(1, h)), v: Math.max(-1, Math.min(1, v)) });
        });
    }, []);

    const handleLeave = useCallback(() => {
        // Animate back to center
        const animateBack = () => {
            setDirection(prev => {
                const speed = 0.15;
                const h = prev.h + (1 - prev.h) * speed;
                const v = prev.v + (1 - prev.v) * speed;
                if (Math.abs(h - 1) < 0.01 && Math.abs(v - 1) < 0.01) return { h: 1, v: 1 };
                requestAnimationFrame(animateBack);
                return { h, v };
            });
        };
        requestAnimationFrame(animateBack);
    }, []);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        el.addEventListener('mousemove', handlePointer);
        el.addEventListener('mouseleave', handleLeave);
        return () => {
            el.removeEventListener('mousemove', handlePointer);
            el.removeEventListener('mouseleave', handleLeave);
        };
    }, [handlePointer, handleLeave]);

    // Build layered text-shadow
    const layers = [];
    for (let i = 1; i <= copies; i++) {
        const frac = i / copies;
        const offsetX = direction.h * i * shadowScaleFactor * fontSize;
        const offsetY = direction.v * i * shadowScaleFactor * fontSize;
        const blur = i * 0.3;
        const opacity = Math.max(0.01, 0.5 * (1 - frac));
        layers.push(`${offsetX.toFixed(1)}px ${offsetY.toFixed(1)}px ${blur.toFixed(1)}px rgba(${hexToRgb(shadowColor)}, ${opacity.toFixed(2)})`);
    }

    return (
        <div
            ref={containerRef}
            className={`relative cursor-default select-none ${className}`}
            style={{ overflow: 'hidden' }}
        >
            <h1
                style={{
                    fontSize,
                    fontWeight,
                    color: textColor,
                    textShadow: layers.join(', '),
                    lineHeight: 1,
                    transition: 'text-shadow 0.05s ease-out',
                    letterSpacing: '-0.02em',
                }}
            >
                {text}
            </h1>
        </div>
    );
};

function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `${r},${g},${b}`;
}

export default MouseTextEffect;
