import React, { useEffect, useRef } from 'react';

/**
 * SpiralBackground — Pure SVG recreation of the Framer Spiral component.
 * Uses golden angle phyllotaxis to position dots in a spiral.
 * Each dot pulses in radius and opacity for a mesmerizing effect.
 */
const SpiralBackground = ({
    totalDots = 400,
    dotRadius = 1.5,
    duration = 4,
    dotColor = '#4ade80',
    backgroundColor = 'transparent',
    minOpacity = 0.15,
    maxOpacity = 0.6,
    className = '',
}) => {
    const svgRef = useRef(null);

    useEffect(() => {
        if (!svgRef.current) return;
        const svg = svgRef.current;
        const SIZE = 400;
        const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
        const CENTER = SIZE / 2;
        const MAX_RADIUS = CENTER - 4;

        // Clear
        svg.innerHTML = '';

        for (let i = 0; i < totalDots; i++) {
            const idx = i + 0.5;
            const frac = idx / totalDots;
            const r = Math.sqrt(frac) * MAX_RADIUS;
            const theta = idx * GOLDEN_ANGLE;
            const x = CENTER + r * Math.cos(theta);
            const y = CENTER + r * Math.sin(theta);

            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x.toString());
            circle.setAttribute('cy', y.toString());
            circle.setAttribute('r', dotRadius.toString());
            circle.setAttribute('fill', dotColor);
            circle.setAttribute('opacity', '0');

            // Opacity animation
            const animOpacity = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
            animOpacity.setAttribute('attributeName', 'opacity');
            animOpacity.setAttribute('values', `${minOpacity};${maxOpacity};${minOpacity}`);
            animOpacity.setAttribute('dur', `${duration}s`);
            animOpacity.setAttribute('begin', `${frac * duration}s`);
            animOpacity.setAttribute('repeatCount', 'indefinite');
            animOpacity.setAttribute('calcMode', 'spline');
            animOpacity.setAttribute('keySplines', '0.4 0 0.6 1;0.4 0 0.6 1');
            circle.appendChild(animOpacity);

            // Radius animation
            const animR = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
            animR.setAttribute('attributeName', 'r');
            animR.setAttribute('values', `${dotRadius * 0.5};${dotRadius * 1.5};${dotRadius * 0.5}`);
            animR.setAttribute('dur', `${duration}s`);
            animR.setAttribute('begin', `${frac * duration}s`);
            animR.setAttribute('repeatCount', 'indefinite');
            animR.setAttribute('calcMode', 'spline');
            animR.setAttribute('keySplines', '0.4 0 0.6 1;0.4 0 0.6 1');
            circle.appendChild(animR);

            svg.appendChild(circle);
        }
    }, [totalDots, dotRadius, duration, dotColor, minOpacity, maxOpacity]);

    return (
        <div
            className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
            style={{ backgroundColor }}
        >
            <svg
                ref={svgRef}
                viewBox="0 0 400 400"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] max-w-none opacity-40"
                preserveAspectRatio="xMidYMid slice"
            />
        </div>
    );
};

export default SpiralBackground;
